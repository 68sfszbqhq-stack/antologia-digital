// Prueba las reglas del plan por carrera en el EMULADOR (no toca datos reales):
// /entrenamiento (avance) y que el alumno lea SOLO su propio /psicometrico.
// Uso: firebase emulators:exec --only firestore,auth --project demo-plan --config <config con puertos 8188/9199> "node scripts/probar-plan.mjs"
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, doc, getDoc, getDocs, setDoc, addDoc, collection, query, where, increment, serverTimestamp } from "firebase/firestore";

const P = "demo-plan";
const BASE = "http://127.0.0.1";
function cliente(nombre) {
  const app = initializeApp({ projectId: P, apiKey: "demo" }, nombre);
  const auth = getAuth(app); connectAuthEmulator(auth, `${BASE}:9199`, { disableWarnings: true });
  const db = getFirestore(app); connectFirestoreEmulator(db, "127.0.0.1", 8188);
  return { auth, db };
}
async function sembrarFicha(uid, ficha) {
  const f = Object.fromEntries(Object.entries(ficha).map(([k, v]) =>
    [k, typeof v === "boolean" ? { booleanValue: v } : { stringValue: v }]));
  const r = await fetch(`${BASE}:8188/v1/projects/${P}/databases/(default)/documents/alumnos/${uid}`,
    { method: "PATCH", headers: { Authorization: "Bearer owner", "Content-Type": "application/json" }, body: JSON.stringify({ fields: f }) });
  if (!r.ok) throw new Error(await r.text());
}
let ok = 0, mal = 0;
const marca = (n, p) => { console.log(`  ${p ? "✓" : "✗"} ${n}`); p ? ok++ : mal++; };
async function intento(n, fn, debe) {
  try { await fn(); marca(n, debe); }
  catch (e) { marca(`${n} [${e.code ?? e.message}]`, !debe && e.code === "permission-denied"); }
}

await fetch(`${BASE}:9199/identitytoolkit.googleapis.com/v1/projects/${P}/accounts`, {
  method: "POST", headers: { Authorization: "Bearer owner", "Content-Type": "application/json" },
  body: JSON.stringify({ localId: "profesor", email: "profe@prueba.mx", password: "secreto123" }),
});
const profe = cliente("profe");
await signInWithEmailAndPassword(profe.auth, "profe@prueba.mx", "secreto123");
const ana = cliente("ana");
const yo = (await createUserWithEmailAndPassword(ana.auth, "ana@prueba.mx", "secreto123")).user;
await sembrarFicha(yo.uid, { matricula: "", nombre: "Ana Pérez", grupo: "5.º A", activo: true, correo: "ana@prueba.mx", origen: "google" });
const beto = cliente("beto");
const otro = (await createUserWithEmailAndPassword(beto.auth, "beto@prueba.mx", "secreto123")).user;
await sembrarFicha(otro.uid, { matricula: "", nombre: "Beto Ruiz", grupo: "5.º A", activo: true, correo: "beto@prueba.mx", origen: "google" });
const intruso = cliente("intruso");
await createUserWithEmailAndPassword(intruso.auth, "sinficha@prueba.mx", "secreto123");

console.log("Resultado del simulador");
const psico = (uid, nombre) => ({ uid, nombre, grupo: "5.º A", celular: "", total: 70, raz: 10, sit: 6, intP: 80, mentira: 0, discOk: 8, perfil: "S", enviado: serverTimestamp() });
await intento("Ana entrega su simulador", () => addDoc(collection(ana.db, "psicometrico"), psico(yo.uid, "Ana Pérez")), true);
await intento("Beto entrega su simulador", () => addDoc(collection(beto.db, "psicometrico"), psico(otro.uid, "Beto Ruiz")), true);
await intento("Ana lista SOLO los suyos (filtra por uid)", async () => {
  const s = await getDocs(query(collection(ana.db, "psicometrico"), where("uid", "==", yo.uid)));
  if (s.size !== 1 || s.docs[0].data().nombre !== "Ana Pérez") throw new Error(`leyó ${s.size}`);
}, true);
await intento("Ana no lista todos los resultados", () => getDocs(collection(ana.db, "psicometrico")), false);
await intento("Ana no lista los de Beto", () => getDocs(query(collection(ana.db, "psicometrico"), where("uid", "==", otro.uid))), false);
await intento("sin sesión no lista nada", () => getDocs(query(collection(cliente("nadie").db, "psicometrico"), where("uid", "==", yo.uid))), false);
await intento("el profesor lista todos", () => getDocs(collection(profe.db, "psicometrico")), true);

console.log("Carrera y avance (/entrenamiento)");
const ref = (c, uid) => doc(c.db, "entrenamiento", uid);
const carrera = (uid, nombre, extra = {}) => ({ uid, nombre, grupo: "5.º A", area: "S", carrera: "Medicina",
  rondas: 0, dominados: 0, ultimaBien: 0, ultimaDe: 0, av: {}, actualizado: serverTimestamp(), ...extra });
const ronda = (uid, nombre, extra = {}) => ({ uid, nombre, grupo: "5.º A", area: "S", carrera: "Medicina",
  rondas: increment(1), dominados: 3, ultimaBien: 7, ultimaDe: 10, av: { "S-a1": { v: 1, m: 0, ultimo: "v" } },
  actualizado: serverTimestamp(), ...extra });
await intento("elegir carrera (doc nuevo, 0 rondas)", () => setDoc(ref(ana, yo.uid), carrera(yo.uid, "Ana Pérez"), { merge: true }), true);
await intento("primera ronda", () => setDoc(ref(ana, yo.uid), ronda(yo.uid, "Ana Pérez"), { merge: true }), true);
await intento("cambiar de carrera sin cambiar rondas", () => setDoc(ref(ana, yo.uid), { uid: yo.uid, nombre: "Ana Pérez", grupo: "5.º A", area: "I", carrera: "Mecatrónica", actualizado: serverTimestamp() }, { merge: true }), true);
await intento("inflar las rondas", () => setDoc(ref(ana, yo.uid), ronda(yo.uid, "Ana Pérez", { rondas: 40 }), { merge: true }), false);
await intento("bajar las rondas", () => setDoc(ref(ana, yo.uid), ronda(yo.uid, "Ana Pérez", { rondas: 0 }), { merge: true }), false);
await intento("área que no existe", () => setDoc(ref(ana, yo.uid), ronda(yo.uid, "Ana Pérez", { area: "Z" }), { merge: true }), false);
await intento("más aciertos que preguntas", () => setDoc(ref(ana, yo.uid), ronda(yo.uid, "Ana Pérez", { ultimaBien: 11 }), { merge: true }), false);
await intento("campo inventado", () => setDoc(ref(ana, yo.uid), ronda(yo.uid, "Ana Pérez", { calificacion: 10 }), { merge: true }), false);
await intento("nombre distinto al de su ficha", () => setDoc(ref(beto, otro.uid), carrera(otro.uid, "Campeón"), { merge: true }), false);
await intento("escribir el avance de otro", () => setDoc(ref(beto, yo.uid), ronda(yo.uid, "Ana Pérez"), { merge: true }), false);
await intento("cuenta sin ficha no guarda", () => setDoc(ref(intruso, intruso.auth.currentUser.uid), carrera(intruso.auth.currentUser.uid, "X"), { merge: true }), false);
await intento("doc nuevo no puede empezar con 5 rondas", () => setDoc(ref(beto, otro.uid), carrera(otro.uid, "Beto Ruiz", { rondas: 5 }), { merge: true }), false);
await intento("Ana lee su avance", async () => {
  const d = (await getDoc(ref(ana, yo.uid))).data();
  if (d.rondas !== 1 || d.carrera !== "Mecatrónica") throw new Error(JSON.stringify(d));
}, true);
await intento("Beto no lee el avance de Ana", () => getDoc(ref(beto, yo.uid)), false);
await intento("un alumno no lista a todos", () => getDocs(collection(ana.db, "entrenamiento")), false);
await intento("el profesor lista a todos", () => getDocs(collection(profe.db, "entrenamiento")), true);

console.log(`\n${ok} bien, ${mal} mal`);
process.exit(mal ? 1 : 0);
