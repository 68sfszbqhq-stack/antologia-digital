// Entrar con la cuenta de Google. Vive aparte porque lo usan dos puertas
// distintas del sitio y tienen que comportarse igual:
//
//   · La evaluación diagnóstica de inicio de ciclo (`/diagnostico`).
//   · El diagnóstico de cada módulo de la antología (`/sesion/N`).
//
// Antes esto vivía dentro de diagnostico.ts. Se sacó aquí al abrir los módulos
// a la cuenta de Google, para no tener dos copias de la misma lógica de
// ventana-emergente-o-redirección: es justo la parte que más se rompe en
// teléfonos viejos, y arreglarla en un solo lugar vale el archivo extra.

import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  type User,
} from "firebase/auth";
import { auth } from "./firebase";

/**
 * ¿Estamos dentro del navegador de una app (WhatsApp, Instagram, Facebook,
 * TikTok)? Ahí las ventanas emergentes sencillamente no abren, así que ni se
 * intenta: se va derecho por redirección.
 *
 * Importa porque los enlaces de este sitio se reparten justamente por WhatsApp,
 * y lo natural es tocarlos ahí mismo.
 */
export function dentroDeUnaApp(): boolean {
  const ua = navigator.userAgent || "";
  return /FBAN|FBAV|Instagram|Line|WhatsApp|TikTok|MicroMessenger|; wv\)/i.test(ua);
}

function proveedorGoogle(): GoogleAuthProvider {
  const p = new GoogleAuthProvider();
  // Que siempre pregunte cuál cuenta: en un salón es normal que varios alumnos
  // usen la misma computadora, y sin esto el segundo entraría como el primero.
  p.setCustomParameters({ prompt: "select_account" });
  return p;
}

/**
 * ¿Es un iPhone o un iPad? (El iPad nuevo se presenta como Mac, pero con
 * pantalla táctil.) En iOS TODOS los navegadores son Safari por dentro, Chrome
 * incluido, así que todos tienen las dos trabas de abajo.
 */
export function esIOS(): boolean {
  const ua = navigator.userAgent || "";
  return /iPhone|iPad|iPod/i.test(ua)
    || (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1);
}

/** Un error con código propio, para que mensajeDeError() lo explique. */
function errorPropio(code: string): Error {
  const e = new Error(code) as Error & { code: string };
  e.code = code;
  return e;
}

/**
 * Entra con Google.
 *
 *   · VENTANA EMERGENTE. Es la buena: no recarga la página y no depende de
 *     cookies de terceros.
 *   · REDIRECCIÓN. Manda al alumno a Google y lo trae de vuelta. Solo salva a
 *     Android dentro de WhatsApp y a teléfonos viejos.
 *
 * EL CICLO DEL IPHONE (dic-2026). Dos trabas juntas:
 *
 *   1. Safari (y Chrome de iPhone, que es Safari por dentro) solo deja abrir la
 *      ventana EN EL INSTANTE del toque. Cualquier `await` antes de
 *      signInWithPopup —aquí había un setPersistence— hace que la bloquee.
 *   2. Bloqueada la ventana, se caía a la redirección. Pero el sitio vive en
 *      github.io y Google regresa por antologia-digital.firebaseapp.com: iOS
 *      aísla los datos de cada dominio y la sesión se pierde de regreso. El
 *      alumno volvía sin sesión, tocaba otra vez y vuelta a empezar.
 *
 * Por eso: (1) NADA de `await` antes de la ventana. La sesión se recuerda
 * igual, porque getAuth() ya guarda en el navegador (IndexedDB) por omisión.
 * (2) En iOS NUNCA se redirige: si la ventana no abre, se avisa con un mensaje
 * claro. (3) Dentro de WhatsApp/Instagram en iOS no funciona ninguno de los
 * dos caminos: se le pide abrir el enlace en Safari.
 *
 * Quien llama a esta función tampoco debe hacer `await` antes (por ejemplo un
 * import() dinámico): tiene que tener el módulo ya cargado al tocar.
 */
export async function entrarConGoogle(): Promise<User | null> {
  const ios = esIOS();

  if (dentroDeUnaApp()) {
    if (ios) throw errorPropio("antologia/abrir-en-safari");
    await signInWithRedirect(auth(), proveedorGoogle());
    return null; // la página se va; no hay nada que devolver
  }

  try {
    const cred = await signInWithPopup(auth(), proveedorGoogle());
    return cred.user;
  } catch (e: any) {
    const codigo = e?.code ?? "";
    const laVentanaNoSirve =
      codigo === "auth/popup-blocked" ||
      codigo === "auth/operation-not-supported-in-this-environment" ||
      codigo === "auth/web-storage-unsupported" ||
      codigo === "auth/internal-error";
    if (!laVentanaNoSirve) throw e; // p. ej. el alumno la cerró a propósito

    // En iPhone la redirección cicla (ver arriba): mejor decirlo claro.
    if (ios) throw errorPropio(codigo === "auth/popup-blocked" ? "antologia/ventana-bloqueada-ios" : "antologia/abrir-en-safari");

    await signInWithRedirect(auth(), proveedorGoogle());
    return null;
  }
}

/**
 * Recoge la sesión de quien volvió de Google por redirección.
 *
 * Hay que llamarla al cargar la página, siempre: si el alumno no venía de una
 * redirección devuelve null y no pasa nada. Sin esto, quien entró por ese camino
 * volvería a la página y parecería que no entró.
 */
export async function sesionPorRedireccion(): Promise<User | null> {
  try {
    const cred = await getRedirectResult(auth());
    return cred?.user ?? null;
  } catch {
    // Si falla, el observador de sesión acabará avisando igual cuando la haya.
    return null;
  }
}

/**
 * ¿Esta sesión de Firebase es una cuenta de Google de verdad?
 *
 * TODO EL SITIO COMPARTE LA MISMA SESIÓN DE FIREBASE, y las otras puertas
 * entran de otra forma: `/landolt` abre una sesión anónima y `/expediente` una
 * con folio (que ante Firebase es un correo y una contraseña de verdad). Si un
 * alumno hizo el test de atención hace un rato, o un papá contestó el
 * cuestionario en esa misma computadora, al llegar aquí Firebase diría que "ya
 * hay alguien identificado" y no lo hay: no es una cuenta de Google, no trae
 * correo real y las reglas rechazarían el documento con un error que nadie
 * entendería.
 *
 * Así que donde se pide Google, cualquier otra sesión se trata como si no
 * hubiera nadie.
 */
export function esCuentaDeGoogle(u: User | null): boolean {
  return Boolean(
    u && !u.isAnonymous && u.providerData.some((p) => p.providerId === "google.com"),
  );
}
