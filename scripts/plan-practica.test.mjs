// Pruebas de la lógica del plan por carrera y del catálogo.
// Uso: node --test scripts/plan-practica.test.mjs   (Node ≥ 22.6 carga los .ts)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aciertosPorTipo, prioridades, armarRonda, areaDeChaside, dominado } from '../src/lib/plan-practica.js';
import { RAZ } from '../src/data/lengua/psicometrico.ts';
import { EJERCICIOS_AREA, AREAS_PLAN, TIPOS_PLAN } from '../src/data/lengua/carreras.ts';
import { EJERCICIOS } from '../src/data/lengua/gimnasio-mental.ts';

test('cada pregunta del simulador tiene tipo', () => {
  for (const q of RAZ) assert.ok(TIPOS_PLAN[q.t], q.q);
});

test('aciertos por tipo cuenta bien', () => {
  const resp = RAZ.map((q) => q.a);          // todo bien
  resp[2] = -1; resp[3] = 0 === RAZ[3].a ? 1 : 0; // dos series mal
  const r = aciertosPorTipo(resp, RAZ);
  assert.equal(r.s.de, 6);
  assert.equal(r.s.bien, 4);
  assert.equal(r.a.bien, 2);
});

test('prioridades: débiles primero, luego el énfasis del área', () => {
  const ev = { porTipo: { s: { bien: 1, de: 6 }, v: { bien: 2, de: 3 }, a: { bien: 2, de: 2 } }, sit: 5 };
  const { debiles, plan } = prioridades(ev, ['p', 'c', 'l']);
  assert.deepEqual(debiles, ['s', 'v', 'j']);
  assert.deepEqual(plan, ['s', 'v', 'j', 'p', 'c', 'l']);
});

test('prioridades sin evaluación = énfasis del área', () => {
  assert.deepEqual(prioridades(null, ['l', 'c', 'j']).plan, ['l', 'c', 'j']);
});

test('armarRonda: no dominados y tipos del plan primero, máximo 4 por tipo', () => {
  const pool = EJERCICIOS_AREA.filter((e) => e.area === 'I').concat(EJERCICIOS);
  const av = { 'I-s1': { v: 1, m: 0, ultimo: 'v' } };
  const ids = armarRonda(pool, av, ['s', 'p'], 10, () => 0.5);
  assert.equal(ids.length, 10);
  assert.equal(new Set(ids).size, 10);
  assert.ok(!ids.includes('I-s1'), 'el dominado no entra si hay pendientes');
  const tipos = ids.map((id) => pool.find((e) => e.id === id).t);
  assert.equal(tipos.filter((t) => t === 's').length, 4);
  assert.equal(tipos.filter((t) => t === 'p').length, 4);
  // Series: quedan I-s2 e I-s3 del área (I-s1 está dominada) y luego 2 generales.
  assert.deepEqual(ids.slice(0, 2).sort(), ['I-s2', 'I-s3']);
  assert.ok(ids.slice(4, 7).every((id) => id.startsWith('I-p')), 'los problemas del área antes que los generales');
});

test('areaDeChaside toma el último entregado', () => {
  assert.equal(areaDeChaside([{ estado: 'entregado', dominantes: ['H', 'C'] }, { estado: 'en curso' }]), 'H');
  assert.equal(areaDeChaside([]), null);
});

test('catálogo: ids únicos, 4 opciones distintas, tipos y áreas válidos', () => {
  const ids = new Set();
  const areas = new Set(AREAS_PLAN.map((a) => a.id));
  for (const e of EJERCICIOS_AREA) {
    assert.ok(!ids.has(e.id), 'id repetido ' + e.id); ids.add(e.id);
    assert.ok(areas.has(e.area), e.id);
    assert.ok(TIPOS_PLAN[e.t], e.id);
    assert.equal(e.o.length, 4, e.id);
    assert.equal(new Set(e.o).size, 4, 'opciones repetidas ' + e.id);
    assert.ok(e.x && e.x.length > 10, e.id);
    assert.ok(e.id.startsWith(e.area + '-' + e.t), 'id no coincide con área/tipo ' + e.id);
  }
  for (const a of AREAS_PLAN) {
    const del = EJERCICIOS_AREA.filter((e) => e.area === a.id);
    assert.ok(del.length >= 20, a.id + ' tiene ' + del.length);
    for (const t of a.enfasis) assert.ok(del.some((e) => e.t === t), a.id + ' sin ' + t);
  }
  assert.ok(!EJERCICIOS.some((e) => ids.has(e.id)), 'choque de ids con el Gimnasio mental');
});

test('dominado', () => {
  assert.equal(dominado({ v: 1, m: 3, ultimo: 'v' }), true);
  assert.equal(dominado({ v: 1, m: 3, ultimo: 'm' }), false);
});

import { practicaPorTipo, mejora } from '../src/lib/plan-practica.js';
test('práctica por tipo suma aciertos y errores', () => {
  const av = { s1: { v: 2, m: 1 }, s2: { v: 1, m: 0 }, 'S-j1': { v: 0, m: 2 }, raro: { v: 5, m: 0 } };
  const r = practicaPorTipo(av, { s1: 's', s2: 's', 'S-j1': 'j' });
  assert.deepEqual(r.porTipo.s, { bien: 3, de: 4 });
  assert.deepEqual(r.porTipo.j, { bien: 0, de: 2 });
  assert.deepEqual(r.total, { bien: 3, de: 6 });
});
test('mejora: antes (simulador) contra ahora (práctica), con mínimo 3 respuestas', () => {
  const prac = { porTipo: { s: { bien: 6, de: 8 }, j: { bien: 3, de: 4 }, v: { bien: 1, de: 2 } } };
  const r = mejora(['s', 'j', 'v'], { s: { bien: 1, de: 6 }, v: { bien: 1, de: 3 } }, 4, prac);
  assert.deepEqual(r, [{ t: 's', antes: 17, ahora: 75, de: 8 }, { t: 'j', antes: 50, ahora: 75, de: 4 }]);
});
