// Lógica del plan de práctica por carrera (Lengua y Comunicación).
// Sin Firebase ni DOM para poder probarla: node --test scripts/plan-practica.test.mjs

/** Nombre corto de los tipos, para los mensajes. */
export const NOMBRE_TIPO = {
  a: 'analogías', s: 'series', v: 'vocabulario', l: 'lógica',
  p: 'problemas', c: 'comprensión', j: 'situaciones de trabajo',
};

/**
 * Aciertos por tipo de razonamiento en el simulador.
 * @param {number[]} respRaz índice elegido por pregunta (-1 = sin contestar)
 * @param {{t:string,a:number}[]} RAZ preguntas del simulador
 * @returns {Record<string,{bien:number,de:number}>}
 */
export function aciertosPorTipo(respRaz, RAZ) {
  const r = {};
  RAZ.forEach((q, i) => {
    const x = r[q.t] || (r[q.t] = { bien: 0, de: 0 });
    x.de++;
    if (respRaz && respRaz[i] === q.a) x.bien++;
  });
  return r;
}

/**
 * Tipos que el alumno debe practicar, del más urgente al menos.
 * Débil = menos del 70 % en ese tipo (o situaciones < 6 de 8). Después se
 * agregan los tipos que pesan en su área. Sin evaluación, solo los del área.
 * @param {{porTipo?:Record<string,{bien:number,de:number}>, sit?:number}|null} eval
 * @param {string[]} enfasisArea
 * @returns {{debiles:string[], plan:string[]}}
 */
export function prioridades(ev, enfasisArea = []) {
  const debiles = [];
  if (ev && ev.porTipo) {
    Object.entries(ev.porTipo)
      .map(([t, x]) => ({ t, f: x.de ? x.bien / x.de : 1 }))
      .filter((x) => x.f < 0.7)
      .sort((a, b) => a.f - b.f || enfasisArea.indexOf(b.t) - enfasisArea.indexOf(a.t))
      .forEach((x) => debiles.push(x.t));
  }
  if (ev && typeof ev.sit === 'number' && ev.sit < 6) debiles.push('j');
  const plan = [...debiles];
  for (const t of enfasisArea) if (!plan.includes(t)) plan.push(t);
  return { debiles, plan };
}

export const dominado = (r) => !!(r && r.v > 0 && r.ultimo === 'v');

/**
 * Elige los ejercicios de una ronda.
 * Orden: no dominados antes que dominados; dentro, los de los tipos del plan
 * (en su orden) antes que el resto; y los del área antes que los generales.
 * @param {{id:string,t:string,area?:string}[]} pool
 * @param {Record<string,{v:number,m:number,ultimo:string}>} av avance
 * @param {string[]} plan tipos prioritarios
 * @param {number} n tamaño de la ronda
 * @param {() => number} azar para desempatar (Math.random por defecto)
 * @returns {string[]} ids
 */
export function armarRonda(pool, av, plan, n = 10, azar = Math.random) {
  const rango = (t) => { const i = plan.indexOf(t); return i < 0 ? plan.length : i; };
  const conPeso = pool.map((e) => ({
    id: e.id,
    k: [dominado(av[e.id]) ? 1 : 0, rango(e.t), e.area ? 0 : 1, azar()],
  }));
  conPeso.sort((x, y) => {
    for (let i = 0; i < x.k.length; i++) if (x.k[i] !== y.k[i]) return x.k[i] - y.k[i];
    return 0;
  });
  // Para que la ronda no sea de un solo tipo: como máximo 4 del mismo.
  const elegidos = [], porTipo = {};
  const tipoDe = Object.fromEntries(pool.map((e) => [e.id, e.t]));
  for (const x of conPeso) {
    const t = tipoDe[x.id];
    if ((porTipo[t] || 0) >= 4) continue;
    elegidos.push(x.id); porTipo[t] = (porTipo[t] || 0) + 1;
    if (elegidos.length === n) return elegidos;
  }
  // Si no alcanzó (pool chico), se completa sin el límite.
  for (const x of conPeso) {
    if (elegidos.length === n) break;
    if (!elegidos.includes(x.id)) elegidos.push(x.id);
  }
  return elegidos;
}

/**
 * Área sugerida por el test vocacional CHASIDE: la primera dominante.
 * @param {{estado?:string, dominantes?:string[]}[]} registros
 */
export function areaDeChaside(registros) {
  const entregados = (registros || []).filter((r) => r && r.estado === 'entregado' && r.dominantes && r.dominantes.length);
  if (!entregados.length) return null;
  const ultimo = entregados[entregados.length - 1];
  return ultimo.dominantes[0];
}

/**
 * Cómo le va al alumno en la práctica, por tipo, a partir de su avance.
 * Cada ejercicio guarda v (veces bien) y m (veces mal); aquí se suman.
 * @param {Record<string,{v:number,m:number}>} av
 * @param {Record<string,string>} tipoDe id de ejercicio → tipo
 * @returns {{total:{bien:number,de:number}, porTipo:Record<string,{bien:number,de:number}>}}
 */
export function practicaPorTipo(av, tipoDe) {
  const total = { bien: 0, de: 0 }, porTipo = {};
  for (const [id, x] of Object.entries(av || {})) {
    const t = tipoDe[id];
    if (!t || !x) continue;
    const v = x.v || 0, m = x.m || 0;
    const p = porTipo[t] || (porTipo[t] = { bien: 0, de: 0 });
    p.bien += v; p.de += v + m; total.bien += v; total.de += v + m;
  }
  return { total, porTipo };
}

/**
 * Compara el simulador con la práctica en los tipos débiles.
 * Solo reporta un tipo si ya contestó al menos 3 ejercicios de él.
 * @returns {{t:string, antes:number, ahora:number, de:number}[]} porcentajes 0-100
 */
export function mejora(debiles, simPorTipo, sit, prac) {
  const r = [];
  for (const t of debiles) {
    const p = prac.porTipo[t];
    if (!p || p.de < 3) continue;
    const antes = t === 'j'
      ? (typeof sit === 'number' ? Math.round((sit / 8) * 100) : null)
      : (simPorTipo && simPorTipo[t] ? Math.round((simPorTipo[t].bien / simPorTipo[t].de) * 100) : null);
    if (antes === null) continue;
    r.push({ t, antes, ahora: Math.round((p.bien / p.de) * 100), de: p.de });
  }
  return r;
}
