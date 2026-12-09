// Cómo se dibuja "Mi evaluación y mi plan".
// Lo comparten la página del alumno (lengua-y-comunicacion/mi-plan.astro) y la
// "Vista del alumno" del panel del profesor, para que el profesor vea EXACTAMENTE
// lo mismo que el alumno. Los estilos viven en src/styles/plan.css (clase .plan-ui).

import { RAZ, DISC_INFO } from "../data/lengua/psicometrico";
import { EJERCICIOS } from "../data/lengua/gimnasio-mental";
import { AREAS_PLAN, EJERCICIOS_AREA, TIPOS_PLAN } from "../data/lengua/carreras";
import { aciertosPorTipo, prioridades, dominado, NOMBRE_TIPO } from "./plan-practica.js";

export type Ej = { id: string; t: string; q: string; big?: string; o: string[]; x: string; area?: string };
export type Av = Record<string, { v: number; m: number; ultimo: string }>;

export const POR_RONDA = 10;
export const esc = (t: unknown) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
export const areaPorId = (id: string | undefined | null) => AREAS_PLAN.find((a) => a.id === id) ?? null;
export const pct = (b: number, d: number) => (d ? Math.round((b / d) * 100) : 0);
const color = (p: number) => (p >= 80 ? "var(--bien)" : p >= 60 ? "var(--medio)" : "var(--mal)");
export const medidor = (p: number) => `<span class="medidor" aria-hidden="true"><i style="width:${p}%;background:${color(p)}"></i></span>`;

/** Ejercicios del plan de un área: los del área más los generales del Gimnasio. */
export function poolDe(area: string | undefined | null): Ej[] {
  return [...EJERCICIOS_AREA.filter((e) => e.area === area), ...EJERCICIOS] as Ej[];
}

/** Aciertos por tipo y situaciones de un registro de /psicometrico. */
export function evaluacion(r: any | null) {
  if (!r) return null;
  const porTipo = r.resp?.raz ? aciertosPorTipo(r.resp.raz, RAZ) : null;
  return { r, porTipo, sit: typeof r.sit === "number" ? r.sit : undefined };
}

/** Tipos débiles y orden del plan para un alumno. */
export function planDe(r: any | null, area: string | undefined | null) {
  const ev = evaluacion(r);
  return prioridades(ev ? { porTipo: ev.porTipo ?? undefined, sit: ev.sit } : null, areaPorId(area)?.enfasis ?? []);
}

export const nivelDe = (total: number) => total >= 80 ? "Vas muy bien" : total >= 60 ? "Vas bien, con detalles por pulir" : "Te conviene practicar más";

export function consejos(r: any): string[] {
  const tips: string[] = [];
  if (r.raz / 16 < 0.7) tips.push("Practica series de números, analogías y problemas de proporciones. Si una pregunta se te atora, avanza y regresa al final.");
  if (r.sit / 8 < 0.75) tips.push("En situaciones de trabajo, la mejor respuesta casi siempre resuelve el problema, avisa a tiempo y habla en privado antes de acusar.");
  if (r.intP < 75) tips.push("En integridad, algunas de tus respuestas justifican saltarse reglas. Las empresas y escuelas revisan eso con mucho cuidado.");
  if (r.mentira >= 2) tips.push("Contestaste como si nunca te hubieras equivocado. Las pruebas reales detectan cuando alguien responde para quedar bien: sé sincero.");
  if (r.discOk < 8) tips.push("Dejaste renglones de personalidad sin contestar. En un examen real eso puede invalidar tu perfil.");
  if (!tips.length) tips.push("Sigue así. Antes del examen real, duerme bien y lee completas las instrucciones.");
  return tips;
}

export function htmlEvaluacion(r: any | null, simUrl: string): string {
  const ev = evaluacion(r);
  if (!ev) return `<div class="panel"><p class="lbl">Tu evaluación</p>
    <h2>Todavía no encontramos tu simulador psicométrico</h2>
    <p class="gris">Si ya lo hiciste, revisa que entraste con la misma cuenta de Google. Si no, hazlo primero: con tu resultado el plan se ajusta a lo que más te falta.</p>
    <div class="fila"><a class="btn" href="${esc(simUrl)}">Hacer el simulador</a></div>
    <p class="gris">Mientras tanto, puedes practicar con los ejercicios de tu carrera.</p></div>`;
  const perfil = r.discOk > 0 ? DISC_INFO[r.perfil] : null;
  const fecha = r.enviado?.toDate ? r.enviado.toDate().toLocaleDateString("es-MX", { day: "numeric", month: "long" }) : "";
  const tipos = ev.porTipo
    ? Object.entries(ev.porTipo).map(([t, x]: any) => `<div class="dato"><small>${esc(TIPOS_PLAN[t].n)}</small><span>${x.bien} de ${x.de}</span>${medidor(pct(x.bien, x.de))}</div>`).join("")
    : "";
  return `<div class="panel">
    <p class="lbl">Tu evaluación${fecha ? " · " + esc(fecha) : ""}</p>
    <div class="fila" style="align-items:flex-end;gap:18px"><p class="grande">${r.total}<span style="font-size:.4em;color:var(--gris)">/100</span></p><h2 style="flex:1;min-width:200px">${nivelDe(r.total)}</h2></div>
    <div class="rejilla">
      <div class="dato"><small>Razonamiento</small><b>${r.raz}<span class="gris" style="font-size:.6em"> /16</span></b>${medidor(pct(r.raz, 16))}</div>
      <div class="dato"><small>Situaciones de trabajo</small><b>${r.sit}<span class="gris" style="font-size:.6em"> /8</span></b>${medidor(pct(r.sit, 8))}</div>
      <div class="dato"><small>Integridad</small><b>${r.intP}%</b>${medidor(r.intP)}</div>
    </div>
    ${tipos ? `<div><p class="lbl" style="margin-bottom:8px">Razonamiento por tipo</p><div class="rejilla">${tipos}</div></div>` : ""}
    ${perfil ? `<div class="truco"><strong>Tu perfil de personalidad: ${esc(perfil.n)}.</strong> ${esc(perfil.t)} <br><strong>Para tu entrevista:</strong> ${esc(perfil.c)}</div>` : ""}
    <div><p class="lbl" style="margin-bottom:8px">Qué te conviene trabajar</p><ul class="consejos">${consejos(r).map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
  </div>`;
}

/**
 * Tarjeta del plan. Con `interactivo` lleva los botones para practicar (página
 * del alumno); sin él es solo lectura (vista del profesor).
 */
export function htmlPlan(r: any | null, area: string | undefined | null, av: Av, interactivo: boolean): string {
  const a = areaPorId(area);
  if (!a) return "";
  const ev = evaluacion(r);
  const { debiles, plan } = planDe(r, area);
  const pool = poolDe(area);
  const cuenta = (t: string | null) => { const d = pool.filter((e) => !t || e.t === t); return { n: d.length, d: d.filter((e) => dominado(av[e.id])).length }; };
  const tot = cuenta(null);
  const tag = interactivo ? "button" : "div";
  const tarjeta = (t: string) => {
    const c = cuenta(t), x = ev?.porTipo?.[t];
    const porque = debiles.includes(t)
      ? `<span class="chip">${t === "j" ? `Situaciones: ${ev?.sit} de 8` : `Sacaste ${x?.bien} de ${x?.de}`}</span>`
      : `<span class="chip area">Clave en tu área</span>`;
    return `<${tag} class="tipo ${debiles.includes(t) ? "urge" : ""}" data-t="${t}"><b>${esc(TIPOS_PLAN[t].n)}</b>${porque}<small>${c.d} de ${c.n} dominados</small>${medidor(pct(c.d, c.n))}</${tag}>`;
  };
  const otros = Object.keys(TIPOS_PLAN).filter((t) => !plan.includes(t));
  const lista = plan.map((t: string) => NOMBRE_TIPO[t as keyof typeof NOMBRE_TIPO]);
  return `<div class="panel">
    <p class="lbl">Tu plan de práctica · ${esc(a.nombre)}</p>
    <h2>Entrena primero: ${esc(lista.slice(0, 3).join(", "))}</h2>
    <p class="gris">${esc(a.porque)} ${debiles.length ? "Empezamos por lo que te salió más bajo en el simulador." : ev ? "En el simulador no saliste bajo en ningún tipo: entrena lo que más pesa en tu área." : ""}</p>
    <p class="gris">Llevas <strong>${tot.d} de ${tot.n}</strong> ejercicios dominados. Las rondas son de ${POR_RONDA} y dan prioridad a lo que todavía no dominas.</p>
    ${interactivo ? `<div class="fila"><button class="btn" id="plan-ronda">Empezar mi ronda personalizada</button></div>` : `<div class="fila"><span class="btn" aria-disabled="true" style="opacity:.6;cursor:default">Empezar mi ronda personalizada</span></div>`}
    <div class="tipos">${plan.map(tarjeta).join("")}</div>
    ${interactivo && otros.length ? `<details><summary class="gris" style="cursor:pointer">Practicar otro tipo</summary><div class="tipos" style="margin-top:10px">${otros.map((t) => `<button class="tipo" data-t="${t}"><b>${esc(TIPOS_PLAN[t].n)}</b><small>${cuenta(t).d} de ${cuenta(t).n} dominados</small></button>`).join("")}</div></details>` : ""}
    <p class="gris" style="font-size:.85rem">Esta práctica no cuenta para tu calificación: es para que llegues listo a tu examen de admisión y a tus entrevistas.</p>
  </div>`;
}

/** Encabezado de la carrera, solo lectura (para la vista del profesor). */
export function htmlCarreraLectura(carrera: string | undefined, area: string | undefined): string {
  const a = areaPorId(area);
  return `<div class="panel"><p class="lbl">Tu carrera</p>
    <h2>${carrera ? "Vas a entrenar para " + esc(carrera.replace(/^Otra: /, "el área ")) : "¿Qué quieres estudiar?"}</h2>
    ${a ? `<p class="gris">Área: ${esc(a.nombre)}</p>` : `<p class="gris">Todavía no elige carrera.</p>`}</div>`;
}
