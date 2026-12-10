// Guardar en Firebase el avance del reto «Programa a Chispa» (Módulo 2.4).
//
// Como en alumno.ts, esto es solo la puerta amable: quien decide qué entra es
// firestore.rules (bloque "Programa a Chispa"). Lo que hay que saber de allá:
//
//   · Un documento por alumno: /retochispa/<uid>.
//   · `hechos` solo crece: las reglas rechazan una lista que pierda niveles.
//   · Nombre y grupo tienen que ser exactamente los de la ficha.
//   · `soluciones` guarda el código con el que superó cada nivel, para que el
//     profesor pueda revisarlo (las reglas no pueden saber si el nivel se
//     superó de verdad; el código es la evidencia).
//
// El profesor lo ve en su cuaderno de notas (/calificaciones), en la columna
// «Programa a Chispa».

import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import type { User } from "firebase/auth";
import { db } from "./firebase";
import type { Ficha } from "./alumno";

/** Tope por solución: de sobra para cualquier nivel, y evita usar esto de almacén. */
const MAX_CODIGO = 4000;

export interface AvanceChispa {
  hechos: string[];
  soluciones: Record<string, string>;
}

export async function leerAvanceChispa(uid: string): Promise<AvanceChispa | null> {
  const snap = await getDoc(doc(db(), "retochispa", uid));
  if (!snap.exists()) return null;
  const d = snap.data();
  return { hechos: d.hechos ?? [], soluciones: d.soluciones ?? {} };
}

export async function guardarAvanceChispa(u: User, ficha: Ficha, a: AvanceChispa): Promise<void> {
  const soluciones: Record<string, string> = {};
  for (const id of a.hechos) soluciones[id] = (a.soluciones[id] ?? "").slice(0, MAX_CODIGO);
  await setDoc(doc(db(), "retochispa", u.uid), {
    uid: u.uid,
    nombre: ficha.nombre,
    grupo: ficha.grupo,
    hechos: a.hechos,
    niveles: a.hechos.length,
    soluciones,
    actualizado: serverTimestamp(),
  });
}
