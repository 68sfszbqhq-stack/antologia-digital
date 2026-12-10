// Catálogo de práctica por área de carrera (Lengua y Comunicación).
//
// Lo usa /lengua-y-comunicacion/mi-plan: el alumno ve su resultado del
// simulador psicométrico, elige la carrera que quiere estudiar y practica con
// ejercicios ambientados en esa área, dando prioridad a los tipos de
// razonamiento en los que salió más bajo.
//
// Las áreas son las siete del test vocacional CHASIDE (src/lib/chaside.js), para
// que el resultado de ese test sirva de sugerencia. Los tipos usan las mismas
// letras que el Gimnasio mental y el simulador (a, s, v, l, p, c) más "j"
// (situaciones de trabajo en el área).
//
// Formato igual que el Gimnasio mental: en `o` la PRIMERA opción es la correcta;
// la página las baraja. `x` explica la respuesta. Todos los ejercicios son
// originales; las cifras de los problemas son ilustrativas.
//
// OJO: el avance del alumno se guarda por `id`. No reutilizar un id para otra
// pregunta; si una se quita, que su id no vuelva a usarse.

import type { Ejercicio } from './gimnasio-mental';

export const TIPOS_PLAN: Record<string, { n: string; truco: string }> = {
  a: { n: 'Analogías', truco: 'Di en voz alta la relación del primer par ("el pez vive en el agua") y aplícala tal cual al segundo.' },
  s: { n: 'Series', truco: 'Escribe cuánto cambia de un término al siguiente. Si no es una suma fija, prueba multiplicar o busca dos patrones que se alternan.' },
  v: { n: 'Vocabulario', truco: 'Usa la palabra en una oración que conozcas y cámbiala por cada opción: la que no cambia el sentido es la buena.' },
  l: { n: 'Lógica', truco: 'Usa solo lo que dicen las premisas, no lo que tú sabes o supones. Si las premisas no lo aseguran, la respuesta es "no se puede saber".' },
  p: { n: 'Problemas', truco: 'Antes de calcular, escribe qué te piden. Resuelve por pasos pequeños y revisa si el resultado tiene sentido.' },
  c: { n: 'Comprensión', truco: 'Fíjate en las palabras que cambian el sentido: "podría", "pocos", "aunque", "no", "hasta". Un hecho se puede comprobar; una opinión, no.' },
  j: { n: 'Situaciones', truco: 'Busca la opción que resuelve el problema, es honesta y cuida a las personas. Desconfía de las que esconden, culpan o se saltan reglas.' },
};

export type Area = {
  id: string;
  nombre: string;
  carreras: string[];
  // Tipos que más se usan en esa área, en orden. Es una decisión didáctica
  // (qué conviene entrenar para esa clase de carrera), no un dato oficial de
  // ningún examen de admisión.
  enfasis: string[];
  porque: string;
};

export const AREAS_PLAN: Area[] = [
  { id: 'C', nombre: 'Administrativas y Contables',
    carreras: ['Contaduría', 'Administración de empresas', 'Comercio internacional', 'Mercadotecnia', 'Finanzas', 'Turismo', 'Gastronomía'],
    enfasis: ['p', 'c', 'l'],
    porque: 'En estas carreras calculas porcentajes y ganancias, lees informes y decides con datos.' },
  { id: 'H', nombre: 'Humanísticas y Sociales',
    carreras: ['Derecho', 'Psicología', 'Ciencias de la comunicación', 'Educación', 'Trabajo social', 'Historia', 'Lenguas'],
    enfasis: ['c', 'v', 'a'],
    porque: 'En estas carreras lees mucho, argumentas y necesitas un vocabulario preciso.' },
  { id: 'A', nombre: 'Artísticas',
    carreras: ['Diseño gráfico', 'Arquitectura', 'Artes visuales', 'Música', 'Danza', 'Cine y animación', 'Diseño de modas'],
    enfasis: ['a', 's', 'p'],
    porque: 'En estas carreras encuentras patrones, trabajas con escalas y proporciones y relacionas ideas de forma creativa.' },
  { id: 'S', nombre: 'Medicina y Ciencias de la Salud',
    carreras: ['Medicina', 'Enfermería', 'Nutrición', 'Odontología', 'Fisioterapia', 'Químico farmacobiólogo', 'Readaptación y activación física'],
    enfasis: ['c', 'l', 'p'],
    porque: 'En estas carreras lees con cuidado indicaciones y estudios, razonas con precisión y calculas cantidades.' },
  { id: 'I', nombre: 'Ingeniería y Computación',
    carreras: ['Ingeniería en sistemas', 'Ingeniería civil', 'Ingeniería mecánica', 'Ingeniería industrial', 'Mecatrónica', 'Electrónica'],
    enfasis: ['s', 'p', 'l'],
    porque: 'En estas carreras resuelves problemas con números, sigues reglas lógicas y encuentras patrones.' },
  { id: 'D', nombre: 'Defensa y Seguridad',
    carreras: ['Criminología', 'Criminalística', 'Seguridad pública', 'Protección civil', 'Carrera militar o naval'],
    enfasis: ['l', 'c', 'j'],
    porque: 'En estas carreras sacas conclusiones de pistas y declaraciones, y tomas decisiones bajo presión.' },
  { id: 'E', nombre: 'Ciencias Exactas y Agropecuarias',
    carreras: ['Matemáticas', 'Física', 'Química', 'Biología', 'Agronomía', 'Medicina veterinaria', 'Ingeniería ambiental'],
    enfasis: ['s', 'p', 'l'],
    porque: 'En estas carreras trabajas con números, experimentos y conclusiones que deben probarse.' },
];

type EjArea = Ejercicio & { area: string };
const de = (area: string, lista: Ejercicio[]): EjArea[] => lista.map((e) => ({ ...e, area }));

export const EJERCICIOS_AREA: EjArea[] = [
  // ═══ C · Administrativas y Contables ═══════════════════════════════════════
  ...de('C', [
    { id: 'C-a1', t: 'a', q: 'Factura es a venta como recibo de nómina es a…', o: ['pago de sueldo', 'renta', 'impuesto', 'cliente'], x: 'Es "documento → lo que comprueba". La factura comprueba una venta; el recibo de nómina, el pago del sueldo.' },
    { id: 'C-a2', t: 'a', q: 'Contador es a estado financiero como arquitecto es a…', o: ['plano', 'edificio', 'ladrillo', 'obra'], x: 'Es "profesional → documento que elabora". El contador elabora estados financieros; el arquitecto, planos. El edificio lo construyen otros.' },
    { id: 'C-a3', t: 'a', q: 'Proveedor es a empresa como empresa es a…', o: ['cliente', 'socio', 'banco', 'gerente'], x: 'Es una cadena de venta: el proveedor le vende a la empresa y la empresa le vende al cliente.' },
    { id: 'C-s1', t: 's', q: 'Ventas por mes, en miles de pesos. ¿Qué número sigue?', big: '12 · 15 · 18 · 21 · ?', o: ['24', '23', '25', '27'], x: 'Las ventas suben 3 mil cada mes: 21 + 3 = 24.' },
    { id: 'C-s2', t: 's', q: 'Un ahorro se duplica cada año. ¿Cuánto habrá el siguiente año?', big: '$500 · $1,000 · $2,000 · $4,000 · ?', o: ['$8,000', '$6,000', '$5,000', '$16,000'], x: 'Cada año es el doble: $4,000 × 2 = $8,000.' },
    { id: 'C-v1', t: 'v', q: 'En contabilidad, el PASIVO es…', o: ['lo que la empresa debe', 'lo que la empresa tiene', 'lo que la empresa gana al año', 'lo que la empresa vende'], x: 'El activo es lo que la empresa tiene; el pasivo, lo que debe (préstamos, cuentas por pagar).' },
    { id: 'C-v2', t: 'v', q: 'Un negocio RENTABLE es uno que…', o: ['deja ganancia', 'se puede rentar', 'es muy caro', 'vende barato'], x: 'Rentable viene de "renta" en el sentido de beneficio: produce más de lo que cuesta.' },
    { id: 'C-v3', t: 'v', q: 'Antónimo de SUPERÁVIT', o: ['déficit', 'ganancia', 'presupuesto', 'ahorro'], x: 'Superávit es cuando entra más de lo que sale; déficit, cuando sale más de lo que entra.' },
    { id: 'C-l1', t: 'l', q: 'Todas las facturas válidas llevan RFC. Este papel no lleva RFC. Por lo tanto…', o: ['no es una factura válida', 'es una factura válida', 'es un recibo de nómina', 'no se puede saber'], x: 'Si tuviera que ser factura válida, llevaría RFC. Como no lo lleva, no es una factura válida.' },
    { id: 'C-l2', t: 'l', q: 'Algunos clientes pagan con tarjeta. Rosa es clienta. Por lo tanto…', o: ['no se puede saber si Rosa paga con tarjeta', 'Rosa paga con tarjeta', 'Rosa paga en efectivo', 'todos pagan con tarjeta'], x: '"Algunos" no es "todos". Rosa puede estar en cualquiera de los dos grupos.' },
    { id: 'C-l3', t: 'l', q: 'Una tienda vendió más en marzo que en enero y menos en marzo que en abril. En febrero vendió menos que en enero. ¿En qué mes vendió menos?', o: ['febrero', 'enero', 'marzo', 'abril'], x: 'Ordena de más a menos: abril, marzo, enero, febrero.' },
    { id: 'C-p1', t: 'p', q: 'Compras un producto en $80 y lo vendes en $100. ¿Qué porcentaje ganas sobre lo que te costó?', o: ['25%', '20%', '80%', '15%'], x: 'Ganas $20. Sobre el costo: 20 ÷ 80 = 0.25 = 25%. (El 20% sería sobre el precio de venta: es la trampa.)' },
    { id: 'C-p2', t: 'p', q: 'Un artículo cuesta $1,000 más IVA de 16%. ¿Cuánto pagas en total?', o: ['$1,160', '$1,016', '$1,600', '$1,100'], x: 'El 16% de $1,000 es $160. $1,000 + $160 = $1,160.' },
    { id: 'C-p3', t: 'p', q: 'Tres socios reparten $36,000 de ganancia en proporción 1 : 2 : 3. ¿Cuánto recibe el que tiene la parte mayor?', o: ['$18,000', '$12,000', '$6,000', '$9,000'], x: '1 + 2 + 3 = 6 partes. $36,000 ÷ 6 = $6,000 por parte. La mayor son 3 partes: $18,000.' },
    { id: 'C-c1', t: 'c', q: '"Las ventas crecieron, aunque las ganancias bajaron." ¿Qué es lo más probable?', o: ['Se vendió más, pero los costos subieron todavía más', 'Se vendió menos que antes', 'La empresa ganó más que antes', 'Es imposible: ventas y ganancias siempre van juntas'], x: '"Aunque" marca un contraste. Se puede vender más y ganar menos si los costos crecen más que las ventas.' },
    { id: 'C-c2', t: 'c', q: 'Un informe dice: "El 60% de los clientes encuestados está satisfecho". Encuestaron a 20 clientes. ¿Qué debes tomar en cuenta?', o: ['Son pocos clientes para hablar de todos', 'Que 60 clientes están satisfechos', 'Que el 40% presentó una queja', 'Que todos los clientes están satisfechos'], x: 'El 60% de 20 son 12 personas. Es una muestra pequeña. Y no estar satisfecho no es lo mismo que haberse quejado.' },
    { id: 'C-c3', t: 'c', q: '"La promoción aplica en compras mayores a $500." Si tu compra es de exactamente $500…', o: ['no aplica: tiene que ser más de $500', 'sí aplica', 'aplica la mitad del descuento', 'no se puede saber'], x: '"Mayores a $500" quiere decir más de $500. Si dijera "de $500 o más", sí aplicaría.' },
    { id: 'C-j1', t: 'j', q: 'Al cerrar la caja te sobran $200 y no sabes de dónde salen.', o: ['Lo reportas y revisas los tickets del día', 'Te los guardas: nadie lo va a notar', 'Los dejas en la caja sin decir nada', 'Los usas para cubrir un faltante de otro día'], x: 'Un sobrante también es un error de registro. Reportarlo y buscar la causa protege a la empresa y a ti.' },
    { id: 'C-j2', t: 'j', q: 'Un cliente te pide una factura con fecha anterior "para que le cuadre".', o: ['Le explicas con amabilidad que no se puede y le das la factura con la fecha real', 'La haces para no perder la venta', 'Le dices que la pida en otra sucursal', 'Cambias la fecha solo esta vez'], x: 'Alterar la fecha de una factura es falsear un documento fiscal. Se puede decir que no sin perder la amabilidad.' },
    { id: 'C-j3', t: 'j', q: 'Tu jefe te pide un reporte para mañana y faltan datos de otra área.', o: ['Pides los datos hoy mismo y avisas a tu jefe qué falta', 'Inventas los números que faltan', 'Lo entregas incompleto sin avisar', 'Esperas a que te los manden'], x: 'Pedir a tiempo y avisar qué falta evita sorpresas. Inventar datos puede llevar a malas decisiones.' },
  ]),

  // ═══ H · Humanísticas y Sociales ═══════════════════════════════════════════
  ...de('H', [
    { id: 'H-a1', t: 'a', q: 'Juez es a sentencia como maestro es a…', o: ['calificación', 'escuela', 'alumno', 'pizarrón'], x: 'Es "persona → decisión que emite". El juez dicta sentencias; el maestro asigna calificaciones.' },
    { id: 'H-a2', t: 'a', q: 'Prólogo es a libro como introducción es a…', o: ['ensayo', 'índice', 'conclusión', 'autor'], x: 'Es "parte inicial → obra". El prólogo abre un libro; la introducción abre un ensayo.' },
    { id: 'H-a3', t: 'a', q: 'Psicólogo es a paciente como abogado es a…', o: ['cliente', 'juez', 'ley', 'juicio'], x: 'Es "profesional → persona a la que atiende". El abogado atiende a su cliente.' },
    { id: 'H-s1', t: 's', q: '¿Qué siglo sigue?', big: 'XV · XVI · XVII · XVIII · ?', o: ['XIX', 'XX', 'XVIX', 'XIV'], x: 'Son números romanos que suben de uno en uno: 15, 16, 17, 18 y luego 19 = XIX.' },
    { id: 'H-s2', t: 's', q: 'Una elección se repite cada 6 años. ¿Qué año sigue?', big: '2000 · 2006 · 2012 · 2018 · ?', o: ['2024', '2022', '2030', '2026'], x: 'Se suman 6 años cada vez: 2018 + 6 = 2024.' },
    { id: 'H-v1', t: 'v', q: 'EMPATÍA significa…', o: ['ponerse en el lugar del otro', 'estar de acuerdo con todos', 'sentir lástima por alguien', 'caerle bien a la gente'], x: 'Empatía es entender lo que siente otra persona desde su punto de vista. No es darle la razón ni tenerle lástima.' },
    { id: 'H-v2', t: 'v', q: 'Antónimo de LÍCITO', o: ['ilegal', 'justo', 'formal', 'permitido'], x: 'Lícito es lo que la ley permite. Lo contrario es ilegal. "Permitido" sería sinónimo.' },
    { id: 'H-v3', t: 'v', q: 'Una frase AMBIGUA es una que…', o: ['se puede entender de varias formas', 'es muy antigua', 'es muy clara', 'es falsa'], x: 'Ambiguo es lo que admite más de una interpretación. En un texto legal o en una entrevista, conviene evitarlo.' },
    { id: 'H-l1', t: 'l', q: 'Toda persona acusada se considera inocente hasta que se demuestre lo contrario. A Raúl lo acusaron, pero aún no hay sentencia. Por lo tanto…', o: ['Raúl se considera inocente', 'Raúl es culpable', 'está comprobado que Raúl no lo hizo', 'no se puede decir nada de Raúl'], x: 'La regla dice cómo se le considera mientras no haya sentencia: inocente. Eso no prueba que no lo hizo; solo que no se ha demostrado.' },
    { id: 'H-l2', t: 'l', q: 'Si un texto no cita sus fuentes, no sirve para una investigación. Este texto sí sirve para una investigación. Por lo tanto…', o: ['cita sus fuentes', 'no cita sus fuentes', 'es un libro', 'no se puede saber'], x: 'Si no citara fuentes, no serviría. Como sí sirve, tiene que citarlas.' },
    { id: 'H-l3', t: 'l', q: 'Ningún testigo vio la cara del ladrón. Marta es testigo. Por lo tanto…', o: ['Marta no vio la cara del ladrón', 'Marta vio la cara del ladrón', 'Marta es sospechosa', 'no se puede saber'], x: 'Si NINGÚN testigo la vio y Marta es testigo, Marta no la vio.' },
    { id: 'H-p1', t: 'p', q: 'En un grupo de 40 alumnos, el 25% habla inglés. ¿Cuántos NO lo hablan?', o: ['30', '10', '25', '15'], x: 'El 25% de 40 es 10. Los que no lo hablan: 40 − 10 = 30.' },
    { id: 'H-p2', t: 'p', q: 'En una encuesta a 200 personas, 3 de cada 8 apoyan una propuesta. ¿Cuántas la apoyan?', o: ['75', '60', '80', '125'], x: '200 ÷ 8 = 25 grupos de ocho. En cada grupo la apoyan 3: 25 × 3 = 75.' },
    { id: 'H-p3', t: 'p', q: 'Un libro tiene 360 páginas y lees 24 al día. ¿En cuántos días lo terminas?', o: ['15', '12', '18', '20'], x: '360 ÷ 24 = 15 días.' },
    { id: 'H-c1', t: 'c', q: '"No es que el alumno no quiera aprender, es que no ha tenido la oportunidad." El autor sugiere que…', o: ['la falta de oportunidades explica la situación', 'el alumno no quiere aprender', 'el alumno es flojo', 'el alumno ya tuvo muchas oportunidades'], x: 'La frase descarta la falta de ganas ("no es que no quiera") y propone otra causa: la falta de oportunidad.' },
    { id: 'H-c2', t: 'c', q: 'Un artículo dice "según expertos, el problema es grave", pero no dice quiénes son. ¿Qué es lo más crítico?', o: ['No se sabe quiénes son los expertos ni si conocen el tema', 'El artículo es falso, seguro', 'El problema no es grave', 'Los expertos siempre tienen razón'], x: 'Sin nombres no puedes verificar la fuente. Eso no prueba que sea falso, pero sí que falta información para creerlo.' },
    { id: 'H-c3', t: 'c', q: '¿Cuál de estas oraciones presenta un ARGUMENTO y no solo una opinión?', o: ['Conviene leer a diario porque así se amplía el vocabulario', 'Leer es lo mejor que hay', 'Me encanta leer', 'Los libros son bonitos'], x: 'Un argumento da una razón ("porque…") que apoya la idea. Las otras solo expresan un gusto.' },
    { id: 'H-j1', t: 'j', q: 'Haces una entrevista para una investigación y la persona se pone a llorar al contar su historia.', o: ['Haces una pausa, le das tiempo y le preguntas si quiere continuar', 'Sigues con las preguntas para terminar a tiempo', 'Apagas la grabadora y te vas', 'Le dices que no llore'], x: 'La persona está antes que tu entrevista. Una pausa respetuosa cuida su bienestar y su confianza.' },
    { id: 'H-j2', t: 'j', q: 'Dos compañeros discuten fuerte en una reunión y te piden que digas quién tiene razón.', o: ['Escuchas a los dos y buscan juntos un punto en común', 'Le das la razón a tu amigo', 'Te sales de la reunión', 'Lo someten a votación de inmediato'], x: 'Mediar es escuchar las dos posturas y encontrar acuerdos, no elegir un ganador.' },
    { id: 'H-j3', t: 'j', q: 'Encuentras en internet un texto perfecto para tu ensayo.', o: ['Lo citas y lo comentas con tus palabras', 'Lo copias sin citar porque nadie lo notará', 'Le cambias algunas palabras para que no se note', 'No lo usas aunque te sirva'], x: 'Usar ideas ajenas está bien si das crédito. Copiar o disfrazar el texto es plagio.' },
  ]),

  // ═══ A · Artísticas ════════════════════════════════════════════════════════
  ...de('A', [
    { id: 'A-a1', t: 'a', q: 'Pintor es a lienzo como escultor es a…', o: ['piedra', 'museo', 'pincel', 'galería'], x: 'Es "artista → material sobre el que trabaja". El pintor trabaja sobre lienzo; el escultor, sobre piedra (o madera, barro…).' },
    { id: 'A-a2', t: 'a', q: 'Nota es a melodía como palabra es a…', o: ['oración', 'letra', 'libro', 'voz'], x: 'Es "parte → conjunto que forma". Varias notas forman una melodía; varias palabras, una oración.' },
    { id: 'A-a3', t: 'a', q: 'Plano es a arquitecto como partitura es a…', o: ['compositor', 'piano', 'concierto', 'nota'], x: 'Es "documento → quien lo crea". El arquitecto dibuja planos; el compositor escribe partituras.' },
    { id: 'A-s1', t: 's', q: 'Colores del arcoíris en orden. ¿Cuál sigue?', big: 'rojo · naranja · amarillo · verde · ?', o: ['azul', 'morado', 'blanco', 'rosa'], x: 'El orden del arcoíris es rojo, naranja, amarillo, verde, azul, añil y violeta.' },
    { id: 'A-s2', t: 's', q: 'La flecha gira siempre igual. ¿Cuál sigue?', big: '↖ · ↗ · ↘ · ?', o: ['↙', '↖', '↑', '→'], x: 'Cada vez gira un cuarto de vuelta en el sentido del reloj: después de ↘ viene ↙.' },
    { id: 'A-v1', t: 'v', q: 'Sinónimo de ESTÉTICO', o: ['bello', 'útil', 'caro', 'moderno'], x: 'Estético se refiere a la belleza: algo agradable a la vista.' },
    { id: 'A-v2', t: 'v', q: 'Antónimo de MONÓTONO', o: ['variado', 'aburrido', 'lento', 'sencillo'], x: 'Monótono es lo que no cambia, siempre igual. Lo contrario es variado.' },
    { id: 'A-v3', t: 'v', q: 'En arte, un BOCETO es…', o: ['un dibujo previo y rápido', 'la obra terminada', 'el marco del cuadro', 'una técnica de pintura al óleo'], x: 'El boceto es el primer trazo para probar una idea antes de la obra final.' },
    { id: 'A-l1', t: 'l', q: 'Si la exposición se cancela, se devuelve el dinero de los boletos. No devolvieron el dinero. Por lo tanto…', o: ['la exposición no se canceló', 'la exposición se canceló', 'la exposición fue gratis', 'no se puede saber'], x: 'Si se hubiera cancelado, habrían devuelto el dinero. Como no lo devolvieron, no se canceló.' },
    { id: 'A-l2', t: 'l', q: 'Algunos integrantes de la banda del barrio leen partitura. Iván está en esa banda. Por lo tanto…', o: ['no se puede saber si Iván lee partitura', 'Iván lee partitura', 'Iván no lee partitura', 'todos leen partitura'], x: '"Algunos" no asegura nada sobre una persona en particular.' },
    { id: 'A-l3', t: 'l', q: 'Un cubo se pinta de rojo por fuera y luego se corta en 8 cubitos iguales (2 × 2 × 2). ¿Cuántas caras pintadas tiene cada cubito?', o: ['3', '1', '2', '6'], x: 'Con un corte de 2 × 2 × 2, cada cubito es una esquina del cubo grande, y cada esquina tiene 3 caras hacia afuera.' },
    { id: 'A-p1', t: 'p', q: 'Un cartel mide 60 cm × 90 cm. Lo reduces a la tercera parte (escala 1 : 3). ¿Cuánto mide?', o: ['20 cm × 30 cm', '30 cm × 45 cm', '15 cm × 30 cm', '20 cm × 60 cm'], x: 'Se dividen las dos medidas entre 3: 60 ÷ 3 = 20 y 90 ÷ 3 = 30.' },
    { id: 'A-p2', t: 'p', q: 'Una canción va a 120 pulsos por minuto. ¿Cuántos pulsos hay en 45 segundos?', o: ['90', '75', '120', '60'], x: '120 pulsos en 60 s son 2 por segundo. En 45 s: 45 × 2 = 90.' },
    { id: 'A-p3', t: 'p', q: 'En un plano a escala 1 : 100, una pared mide 4.5 cm. ¿Cuánto mide en la realidad?', o: ['4.5 m', '45 m', '45 cm', '450 m'], x: '4.5 cm × 100 = 450 cm, que son 4.5 metros.' },
    { id: 'A-c1', t: 'c', q: 'Una crítica dice: "La obra es arriesgada, aunque no siempre convence." El crítico opina que…', o: ['la obra tiene mérito, pero también fallas', 'la obra es mala', 'la obra es perfecta', 'la obra es aburrida'], x: '"Arriesgada" es un elogio y "aunque no siempre convence" marca una falla. Reconoce las dos cosas.' },
    { id: 'A-c2', t: 'c', q: '¿Cuál de estas oraciones sobre un cuadro es un HECHO?', o: ['Mide 1.2 metros de ancho', 'Transmite mucha tristeza', 'Es la mejor obra del autor', 'Sus colores son demasiado fuertes'], x: 'La medida se puede comprobar con una cinta. Las demás dependen de quien mira.' },
    { id: 'A-c3', t: 'c', q: 'El cliente pidió "un logo sencillo, pero que se note". ¿Qué propuesta respeta mejor la petición?', o: ['Pocas formas y un color fuerte', 'Muchos detalles y degradados', 'Solo texto gris pequeño', 'Una ilustración muy compleja'], x: '"Sencillo" pide pocas formas; "que se note" pide contraste. Las otras opciones fallan en una de las dos.' },
    { id: 'A-j1', t: 'j', q: 'Un cliente rechaza tu diseño después de tres cambios.', o: ['Le pides ejemplos de lo que le gusta y acuerdan criterios claros', 'Le dices que no sabe de diseño', 'Dejas el proyecto sin avisar', 'Le mandas otra vez la primera versión'], x: 'Si hay muchos rechazos, faltan criterios compartidos. Pedir referencias concretas ahorra tiempo a los dos.' },
    { id: 'A-j2', t: 'j', q: 'Ves que un compañero publicó como suyo un dibujo de otra persona que encontró en internet.', o: ['Le dices en privado que dé crédito al autor o lo quite', 'Lo exhibes en redes', 'No haces nada', 'Haces lo mismo con otro dibujo'], x: 'Hablarlo en privado corrige el problema y protege al autor original sin humillar a tu compañero.' },
    { id: 'A-j3', t: 'j', q: 'Faltan dos días para la entrega y tu idea no te convence.', o: ['Entregas la mejor versión posible y anotas qué mejorarías', 'Pides una semana más sin explicar por qué', 'No entregas nada', 'Copias un diseño ajeno'], x: 'Cumplir la fecha con tu mejor esfuerzo y saber qué mejorar es lo profesional.' },
  ]),

  // ═══ S · Medicina y Ciencias de la Salud ═══════════════════════════════════
  ...de('S', [
    { id: 'S-a1', t: 'a', q: 'Corazón es a sangre como pulmón es a…', o: ['aire', 'costilla', 'pecho', 'tos'], x: 'Es "órgano → lo que mueve". El corazón bombea sangre; los pulmones meten y sacan aire.' },
    { id: 'S-a2', t: 'a', q: 'Vacuna es a prevenir como medicamento es a…', o: ['tratar', 'enfermar', 'vacunar', 'recetar'], x: 'Es "recurso → para qué sirve". La vacuna previene; el medicamento trata una enfermedad que ya está.' },
    { id: 'S-a3', t: 'a', q: 'Vértebra es a columna como diente es a…', o: ['dentadura', 'boca', 'encía', 'muela'], x: 'Es "parte → conjunto". Las vértebras forman la columna; los dientes, la dentadura. La muela es un tipo de diente.' },
    { id: 'S-s1', t: 's', q: 'Una bacteria se divide en dos cada 20 minutos. ¿Cuántas habrá en el siguiente paso?', big: '1 · 2 · 4 · 8 · ?', o: ['16', '10', '12', '32'], x: 'Cada paso se duplica: 8 × 2 = 16.' },
    { id: 'S-s2', t: 's', q: 'Un medicamento se toma cada 8 horas. ¿Qué hora sigue?', big: '6:00 · 14:00 · 22:00 · ?', o: ['6:00', '4:00', '8:00', '2:00'], x: '22:00 + 8 horas = 30:00, es decir, las 6:00 del día siguiente.' },
    { id: 'S-v1', t: 'v', q: 'En medicina, el DIAGNÓSTICO es…', o: ['identificar qué enfermedad o problema tiene la persona', 'el tratamiento que se receta', 'la receta médica', 'la curación'], x: 'Primero se diagnostica (qué tiene) y después se decide el tratamiento (qué hacer).' },
    { id: 'S-v2', t: 'v', q: 'Antónimo de BENIGNO', o: ['maligno', 'sano', 'leve', 'pequeño'], x: 'Un tumor benigno no invade otros tejidos; uno maligno, sí. Son opuestos.' },
    { id: 'S-v3', t: 'v', q: 'El prefijo HIPER- (como en hipertensión) significa…', o: ['exceso, por encima de lo normal', 'debajo de lo normal', 'dentro de', 'sin, falta de'], x: 'Hiper- es "por encima": hipertensión es presión alta. Hipo- es "por debajo": hipotensión.' },
    { id: 'S-l1', t: 'l', q: 'En esta clínica, se considera fiebre a partir de 38 °C. Ana tiene 37 °C. Por lo tanto, según ese criterio…', o: ['Ana no tiene fiebre', 'Ana tiene fiebre', 'Ana está sana', 'no se puede saber'], x: '37 °C está debajo de 38 °C: con ese criterio, no hay fiebre. Ojo: no tener fiebre no quiere decir estar sano.' },
    { id: 'S-l2', t: 'l', q: 'Todos los pacientes de la sala B tienen diabetes. Pedro tiene diabetes. Por lo tanto…', o: ['no se puede saber si Pedro está en la sala B', 'Pedro está en la sala B', 'Pedro no está en la sala B', 'todos los diabéticos están en la sala B'], x: 'La regla dice que los de la sala B son diabéticos, no que todos los diabéticos estén ahí.' },
    { id: 'S-l3', t: 'l', q: 'A urgencias llegan Luis (grave), Ana (leve) y Juan (moderado). Se atiende primero al más grave. ¿Quién va en segundo lugar?', o: ['Juan', 'Ana', 'Luis', 'Ninguno'], x: 'De más a menos grave: Luis, Juan, Ana. En segundo lugar va Juan.' },
    { id: 'S-p1', t: 'p', q: 'El índice de masa corporal es peso ÷ estatura². Una persona pesa 80 kg y mide 2 m. ¿Cuánto da?', o: ['20', '40', '160', '16'], x: '2 × 2 = 4. 80 ÷ 4 = 20. (El error común es dividir entre 2 sin elevar al cuadrado.)' },
    { id: 'S-p2', t: 'p', q: 'Un suero de 1,000 ml debe pasar en 8 horas. ¿Cuántos ml por hora?', o: ['125', '100', '150', '80'], x: '1,000 ÷ 8 = 125 ml por hora.' },
    { id: 'S-p3', t: 'p', q: 'Una indicación dice: 5 ml cada 8 horas. ¿Cuántos ml se toman en un día?', o: ['15 ml', '40 ml', '24 ml', '10 ml'], x: 'En 24 horas hay 3 tomas (24 ÷ 8). 3 × 5 ml = 15 ml.' },
    { id: 'S-c1', t: 'c', q: '"El estudio encontró que quienes duermen poco tienden a subir de peso." Esto quiere decir que…', o: ['hay una relación, pero no prueba que dormir poco sea la única causa', 'dormir poco engorda siempre', 'todos los que duermen poco suben de peso', 'dormir mucho adelgaza'], x: '"Tienden a" habla de una tendencia, no de algo que pasa siempre ni a todos.' },
    { id: 'S-c2', t: 'c', q: 'La etiqueta de un medicamento dice: "Puede causar somnolencia. No maneje." ¿Qué es lo más prudente?', o: ['No manejar después de tomarlo', 'Manejar despacio', 'Tomarlo con café y manejar', 'Manejar si no sientes sueño'], x: '"Puede causar" avisa de un riesgo aunque no lo sientas todavía. La indicación es clara: no manejar.' },
    { id: 'S-c3', t: 'c', q: 'En redes, un producto dice "cura todo, 100% natural, sin efectos secundarios". ¿Qué es lo más razonable?', o: ['Desconfiar: nada cura todo y "natural" no quiere decir inofensivo', 'Comprarlo porque es natural', 'Compartirlo con tu familia', 'Creerle porque tiene muchos likes'], x: 'Las promesas absolutas son señal de engaño. Muchas plantas son tóxicas: natural no es sinónimo de seguro.' },
    { id: 'S-j1', t: 'j', q: 'Un paciente adulto te pide que no le cuentes a su familia lo que tiene.', o: ['Respetas su confidencialidad y, si tienes dudas, lo consultas con tu responsable', 'Le cuentas a la familia para que lo apoyen', 'Lo comentas en el grupo de WhatsApp del trabajo', 'Le dices que es obligatorio contarlo'], x: 'La información de salud es de la persona. Ante casos especiales, se consulta con el responsable, no se decide solo.' },
    { id: 'S-j2', t: 'j', q: 'Te das cuenta de que le diste una indicación equivocada a un paciente.', o: ['Lo avisas de inmediato a tu responsable y corriges', 'Esperas a ver si pasa algo', 'Lo ocultas para no meterte en problemas', 'Culpas al paciente por no entender'], x: 'En salud, un error escondido puede dañar a alguien. Avisar rápido es lo que lo evita.' },
    { id: 'S-j3', t: 'j', q: 'Un paciente grita en la sala de espera porque lleva dos horas esperando.', o: ['Lo escuchas con calma, le explicas el motivo y le das un tiempo estimado', 'Pides que lo saquen de inmediato', 'Lo ignoras', 'Lo pasas antes que a los pacientes graves'], x: 'Escuchar e informar baja la tensión. Adelantarlo sería injusto con quien está más grave.' },
  ]),

  // ═══ I · Ingeniería y Computación ══════════════════════════════════════════
  ...de('I', [
    { id: 'I-a1', t: 'a', q: 'Volt es a voltaje como metro es a…', o: ['longitud', 'peso', 'tiempo', 'velocidad'], x: 'Es "unidad → lo que mide". El volt mide voltaje; el metro, longitud.' },
    { id: 'I-a2', t: 'a', q: 'Engrane es a máquina como transistor es a…', o: ['circuito', 'electricidad', 'cable', 'batería'], x: 'Es "pieza → conjunto del que forma parte". El transistor es una pieza de un circuito.' },
    { id: 'I-a3', t: 'a', q: 'Teclado es a escribir como ratón es a…', o: ['señalar', 'ver', 'imprimir', 'guardar'], x: 'Es "dispositivo → para qué sirve". Con el ratón señalas y das clic.' },
    { id: 'I-s1', t: 's', q: 'Números contados en binario. ¿Cuál sigue?', big: '1 · 10 · 11 · 100 · 101 · ?', o: ['110', '102', '111', '1000'], x: 'Son 1, 2, 3, 4 y 5 escritos en binario. El 6 en binario es 110.' },
    { id: 'I-s2', t: 's', q: '¿Qué número sigue?', big: '2 · 5 · 11 · 23 · 47 · ?', o: ['95', '94', '71', '96'], x: 'Cada número es el anterior × 2 + 1: 47 × 2 + 1 = 95.' },
    { id: 'I-s3', t: 's', q: '¿Qué número sigue?', big: '1 · 3 · 7 · 15 · 31 · ?', o: ['63', '47', '62', '64'], x: 'Lo que se suma se duplica: +2, +4, +8, +16, ahora +32: 31 + 32 = 63.' },
    { id: 'I-v1', t: 'v', q: 'Algo EFICIENTE es…', o: ['lo que logra el resultado con pocos recursos', 'lo que siempre es rápido', 'lo más caro', 'lo más nuevo'], x: 'Eficiente es lograr la meta gastando poco tiempo, dinero o energía.' },
    { id: 'I-v2', t: 'v', q: 'Antónimo de AUTOMÁTICO', o: ['manual', 'rápido', 'eléctrico', 'digital'], x: 'Lo automático funciona solo; lo manual necesita que una persona lo haga.' },
    { id: 'I-v3', t: 'v', q: 'En programación, un ALGORITMO es…', o: ['una serie de pasos ordenados para resolver un problema', 'un tipo de computadora', 'un error del programa', 'un lenguaje de programación'], x: 'Un algoritmo es una receta: pasos en orden. Después se escribe en algún lenguaje.' },
    { id: 'I-l1', t: 'l', q: 'Un programa tiene la regla: SI la temperatura es mayor a 30, ENTONCES enciende el ventilador. La temperatura es 25. ¿Qué hace esa regla?', o: ['No enciende el ventilador', 'Enciende el ventilador', 'Apaga la computadora', 'No se puede saber'], x: 'La condición (25 > 30) es falsa, así que esa regla no se activa.' },
    { id: 'I-l2', t: 'l', q: 'A es mayor que B. C es menor que B. D es mayor que A. ¿Cuál es el menor?', o: ['C', 'B', 'A', 'D'], x: 'Ordena: D > A > B > C. El menor es C.' },
    { id: 'I-l3', t: 'l', q: 'En un circuito que funciona bien, el foco prende cuando, y solo cuando, los dos interruptores están encendidos. El foco está apagado. ¿Qué se puede asegurar?', o: ['Al menos un interruptor está apagado', 'Los dos interruptores están apagados', 'El primer interruptor está apagado', 'El foco está fundido'], x: 'Si los dos estuvieran encendidos, prendería. No se sabe cuál, pero al menos uno está apagado.' },
    { id: 'I-p1', t: 'p', q: 'Un engrane de 20 dientes mueve a otro de 40 dientes. Si el chico da 10 vueltas, ¿cuántas da el grande?', o: ['5', '20', '10', '2'], x: 'El grande tiene el doble de dientes, así que gira la mitad: 10 ÷ 2 = 5.' },
    { id: 'I-p2', t: 'p', q: 'Un archivo de 600 MB se descarga a 5 MB por segundo. ¿Cuánto tarda?', o: ['2 minutos', '12 minutos', '30 segundos', '3 minutos'], x: '600 ÷ 5 = 120 segundos = 2 minutos.' },
    { id: 'I-p3', t: 'p', q: 'Una rampa sube 3 m de altura en 4 m de distancia horizontal. ¿Cuánto mide la rampa?', o: ['5 m', '7 m', '6 m', '4.5 m'], x: 'Es un triángulo rectángulo: 3² + 4² = 9 + 16 = 25, y la raíz de 25 es 5.' },
    { id: 'I-c1', t: 'c', q: 'Un manual dice: "No conecte el equipo antes de terminar la instalación del software." ¿Qué haces primero?', o: ['Instalar el software', 'Conectar el equipo', 'Las dos cosas a la vez', 'Reiniciar la computadora'], x: '"No… antes de terminar" indica el orden: primero el software, después conectar.' },
    { id: 'I-c2', t: 'c', q: '"El puente resistió la prueba de carga, aunque presentó pequeñas grietas." Lo más razonable es…', o: ['revisar las grietas antes de abrirlo', 'abrirlo de inmediato', 'demolerlo', 'ignorar las grietas porque resistió'], x: '"Aunque" señala un problema que no se debe pasar por alto. Lo prudente es revisarlo.' },
    { id: 'I-c3', t: 'c', q: 'Un anuncio dice: "Batería que dura hasta 20 horas". ¿Qué significa?', o: ['20 horas es lo máximo, en las mejores condiciones', 'Siempre dura 20 horas', 'Dura por lo menos 20 horas', 'Dura 20 horas con el brillo al máximo'], x: '"Hasta" marca un límite superior. En uso normal puede durar menos.' },
    { id: 'I-j1', t: 'j', q: 'Descubres un error en un programa que ya usan los clientes.', o: ['Avisas al equipo, lo documentas y propones la corrección', 'No dices nada para no quedar mal', 'Lo cambias en secreto sin probar', 'Culpas al programador anterior'], x: 'Avisar y documentar permite corregir sin causar errores nuevos. Esconderlo deja a los clientes expuestos.' },
    { id: 'I-j2', t: 'j', q: 'Tu jefe te pide ahorrar usando un material que no cumple la norma de seguridad.', o: ['Explicas el riesgo por escrito y propones otra forma de ahorrar', 'Lo usas porque es una orden', 'Renuncias sin decir nada', 'Lo usas y no lo registras'], x: 'La seguridad de las personas no se negocia. Proponer alternativas muestra que también te importa el costo.' },
    { id: 'I-j3', t: 'j', q: 'En un proyecto en equipo, un integrante no sabe usar la herramienta y retrasa a todos.', o: ['Le explicas lo básico y reparten tareas según lo que cada quien domina', 'Haces su parte sin decirle', 'Pides que lo saquen del equipo', 'Lo dejas solo para que aprenda'], x: 'Enseñar lo básico y repartir bien el trabajo saca adelante el proyecto y al compañero.' },
  ]),

  // ═══ D · Defensa y Seguridad ═══════════════════════════════════════════════
  ...de('D', [
    { id: 'D-a1', t: 'a', q: 'Bombero es a incendio como paramédico es a…', o: ['emergencia médica', 'ambulancia', 'hospital', 'sirena'], x: 'Es "persona → situación que atiende". El paramédico atiende emergencias médicas; la ambulancia es su vehículo.' },
    { id: 'D-a2', t: 'a', q: 'Alarma es a avisar como extintor es a…', o: ['apagar', 'encender', 'avisar', 'almacenar'], x: 'Es "objeto → para qué sirve". La alarma avisa; el extintor apaga el fuego.' },
    { id: 'D-a3', t: 'a', q: 'Pista es a investigador como mapa es a…', o: ['viajero', 'calle', 'brújula', 'país'], x: 'Es "lo que orienta → quien lo usa". La pista orienta al investigador; el mapa, al viajero.' },
    { id: 'D-s1', t: 's', q: 'Una ronda de vigilancia se hace cada 45 minutos. ¿Qué hora sigue?', big: '20:00 · 20:45 · 21:30 · ?', o: ['22:15', '22:00', '22:30', '21:75'], x: '21:30 + 45 min = 22:15.' },
    { id: 'D-s2', t: 's', q: '¿Qué clave sigue?', big: 'A1 · C3 · E5 · G7 · ?', o: ['I9', 'H8', 'I8', 'J9'], x: 'La letra salta una (A, C, E, G, I) y el número va de impar en impar (1, 3, 5, 7, 9).' },
    { id: 'D-v1', t: 'v', q: 'Sinónimo de PRUDENTE', o: ['cauteloso', 'valiente', 'rápido', 'miedoso'], x: 'Prudente es quien piensa antes de actuar para evitar riesgos: cauteloso. No es lo mismo que miedoso.' },
    { id: 'D-v2', t: 'v', q: 'Antónimo de CULPABLE', o: ['inocente', 'acusado', 'sospechoso', 'testigo'], x: 'Lo contrario de culpable es inocente. Acusado y sospechoso aún no dicen si lo es o no.' },
    { id: 'D-v3', t: 'v', q: 'En una investigación, una COARTADA es…', o: ['la prueba de que alguien estaba en otro lugar', 'la confesión del culpable', 'el arma del delito', 'la orden del juez'], x: 'La coartada muestra que la persona no pudo estar en el lugar del hecho.' },
    { id: 'D-l1', t: 'l', q: 'El robo fue a las 10:00. Pedro estuvo en una junta de 9:00 a 11:00 frente a 10 testigos. Por lo tanto…', o: ['Pedro no pudo cometer el robo en persona', 'Pedro es culpable', 'Pedro mintió', 'no se sabe nada'], x: 'No pudo estar en dos lugares a la vez. Ojo: eso no descarta que alguien más lo hiciera por él.' },
    { id: 'D-l2', t: 'l', q: 'Todos los guardias del turno de noche llevan radio. Iván lleva radio. Por lo tanto…', o: ['no se puede saber si Iván es del turno de noche', 'Iván es del turno de noche', 'Iván no es guardia', 'todos los que llevan radio son guardias'], x: 'Otros también pueden llevar radio. La regla no funciona al revés.' },
    { id: 'D-l3', t: 'l', q: 'El sospechoso es más alto que Ramiro, que mide 1.70 m. Un testigo dice que el sospechoso mide 1.65 m. ¿Qué se concluye?', o: ['El dato del testigo no concuerda con lo demás', 'El sospechoso es Ramiro', 'El testigo tiene razón', 'Ramiro mide 1.65 m'], x: 'Si el sospechoso es más alto que 1.70 m, no puede medir 1.65 m. Hay una contradicción que revisar.' },
    { id: 'D-p1', t: 'p', q: 'Una patrulla va a 60 km/h y está a 15 km del lugar. ¿En cuántos minutos llega?', o: ['15', '25', '4', '30'], x: '60 km/h es 1 km por minuto. 15 km = 15 minutos.' },
    { id: 'D-p2', t: 'p', q: 'En un edificio hay 240 personas. Cada salida de emergencia desaloja 40 personas por minuto y hay 3 salidas. ¿Cuánto tarda la evacuación?', o: ['2 minutos', '6 minutos', '3 minutos', '8 minutos'], x: '3 salidas × 40 = 120 personas por minuto. 240 ÷ 120 = 2 minutos.' },
    { id: 'D-p3', t: 'p', q: 'De 50 llamadas de emergencia en un turno, el 30% fueron falsas. ¿Cuántas fueron reales?', o: ['35', '15', '30', '20'], x: 'El 30% de 50 es 15 falsas. Reales: 50 − 15 = 35.' },
    { id: 'D-c1', t: 'c', q: 'Un testigo dice: "Creo que el coche era rojo, pero estaba oscuro." Su declaración…', o: ['muestra duda sobre el color', 'asegura que el coche era rojo', 'prueba que no había coche', 'no sirve para nada'], x: '"Creo" y "estaba oscuro" indican que no está seguro. Sirve, pero con cuidado.' },
    { id: 'D-c2', t: 'c', q: 'Un protocolo dice: "Durante la evacuación, no use los elevadores." Terminó el sismo y estás en el piso 5. ¿Qué haces?', o: ['Bajas por las escaleras', 'Usas el elevador porque es más rápido', 'Esperas el elevador con calma', 'Bajas en elevador solo si hay poca gente'], x: 'La instrucción no tiene excepciones: en la evacuación se usan las escaleras.' },
    { id: 'D-c3', t: 'c', q: '"No hay pruebas de que el acusado estuviera en el lugar." Esto significa que…', o: ['no se ha demostrado que estuvo ahí', 'está demostrado que no estuvo ahí', 'el acusado confesó', 'el acusado es culpable'], x: 'Que falten pruebas de algo no prueba lo contrario. Solo dice que no se ha demostrado.' },
    { id: 'D-j1', t: 'j', q: 'Un compañero te propone repartirse dinero que dejó una persona detenida.', o: ['Te niegas y lo reportas según el procedimiento', 'Aceptas para no quedar mal', 'Aceptas solo una parte', 'No dices nada'], x: 'Quedarse con ese dinero es un delito. Callar te vuelve cómplice.' },
    { id: 'D-j2', t: 'j', q: 'Durante una revisión, una persona se pone agresiva con palabras.', o: ['Mantienes la calma, hablas con voz firme y pides apoyo si hace falta', 'Le gritas más fuerte', 'Lo amenazas', 'Te vas sin decir nada'], x: 'La calma baja la tensión. Pedir apoyo a tiempo es parte del protocolo, no debilidad.' },
    { id: 'D-j3', t: 'j', q: 'En un simulacro, tus compañeros lo toman a broma.', o: ['Sigues el protocolo y les recuerdas para qué sirve el simulacro', 'Te unes a la broma', 'Te sales del simulacro', 'Los acusas sin hablar con ellos'], x: 'El simulacro es para que en una emergencia real todos sepan qué hacer. Tu ejemplo cuenta.' },
  ]),

  // ═══ E · Ciencias Exactas y Agropecuarias ══════════════════════════════════
  ...de('E', [
    { id: 'E-a1', t: 'a', q: 'Agricultor es a cosecha como apicultor es a…', o: ['miel', 'abeja', 'panal', 'flor'], x: 'Es "persona → lo que obtiene de su trabajo". El apicultor obtiene miel.' },
    { id: 'E-a2', t: 'a', q: 'Átomo es a molécula como letra es a…', o: ['palabra', 'abecedario', 'libro', 'sonido'], x: 'Es "parte pequeña → lo que forma al unirse". Átomos forman moléculas; letras forman palabras.' },
    { id: 'E-a3', t: 'a', q: 'Telescopio es a estrellas como microscopio es a…', o: ['células', 'laboratorio', 'lente', 'científico'], x: 'Es "instrumento → lo que permite observar". El microscopio permite ver células.' },
    { id: 'E-s1', t: 's', q: 'Números primos en orden. ¿Cuál sigue?', big: '2 · 3 · 5 · 7 · 11 · ?', o: ['13', '12', '15', '17'], x: 'Un primo solo se divide entre 1 y entre sí mismo. Después del 11, el siguiente primo es 13.' },
    { id: 'E-s2', t: 's', q: '¿Qué número sigue?', big: '1 · 8 · 27 · 64 · ?', o: ['125', '100', '81', '216'], x: 'Son cubos: 1³, 2³, 3³, 4³… el siguiente es 5³ = 125.' },
    { id: 'E-s3', t: 's', q: '¿Qué número sigue?', big: '0.5 · 1.5 · 4.5 · 13.5 · ?', o: ['40.5', '27', '22.5', '39'], x: 'Cada número es el triple del anterior: 13.5 × 3 = 40.5.' },
    { id: 'E-v1', t: 'v', q: 'En ciencia, una HIPÓTESIS es…', o: ['una explicación posible que se pone a prueba', 'una ley ya comprobada', 'el resultado final', 'un experimento fallido'], x: 'La hipótesis se propone primero y el experimento dice si se sostiene o no.' },
    { id: 'E-v2', t: 'v', q: 'Antónimo de FÉRTIL', o: ['estéril', 'húmedo', 'grande', 'sano'], x: 'Fértil es lo que produce (tierra fértil). Lo contrario es estéril.' },
    { id: 'E-v3', t: 'v', q: 'Sinónimo de EXACTO', o: ['preciso', 'grande', 'rápido', 'aproximado'], x: 'Exacto y preciso significan sin error. "Aproximado" es lo contrario.' },
    { id: 'E-l1', t: 'l', q: 'Las plantas necesitan luz para hacer fotosíntesis. Esta planta está a oscuras. Por lo tanto…', o: ['ahora no puede hacer fotosíntesis', 'va a morir hoy', 'hace fotosíntesis sin luz', 'no se puede saber'], x: 'Sin luz no hay fotosíntesis. Que muera hoy no se sigue de la premisa.' },
    { id: 'E-l2', t: 'l', q: 'En un experimento, las plantas con fertilizante crecieron más, pero también recibieron más agua. ¿Qué puedes concluir?', o: ['No se sabe si fue el fertilizante o el agua', 'El fertilizante funciona', 'El agua no influye', 'El experimento demuestra todo'], x: 'Cambiaron dos cosas a la vez. Para saber el efecto del fertilizante, todo lo demás debe ser igual.' },
    { id: 'E-l3', t: 'l', q: 'Todo número divisible entre 6 es divisible entre 3. ¿Cuál afirmación es verdadera?', o: ['Hay números divisibles entre 3 que no lo son entre 6, como el 9', 'Todo número divisible entre 3 es divisible entre 6', 'El 9 es divisible entre 6', 'Ningún número es divisible entre 3 y 6 a la vez'], x: 'La regla no funciona al revés: 9 ÷ 3 = 3, pero 9 ÷ 6 no es exacto.' },
    { id: 'E-p1', t: 'p', q: 'Un terreno rectangular mide 50 m × 20 m. ¿Cuántos metros de alambre necesitas para cercarlo con 2 vueltas?', o: ['280 m', '140 m', '1,000 m', '2,000 m'], x: 'Perímetro: 50 + 20 + 50 + 20 = 140 m. Dos vueltas: 280 m.' },
    { id: 'E-p2', t: 'p', q: 'Una vaca da 18 litros de leche al día. ¿Cuántos litros dan 5 vacas en una semana?', o: ['630', '90', '126', '540'], x: '18 × 5 = 90 litros al día. 90 × 7 = 630 litros.' },
    { id: 'E-p3', t: 'p', q: 'Una solución tiene 20 g de sal en 500 ml. ¿Cuántos gramos hay en 100 ml?', o: ['4 g', '5 g', '10 g', '2 g'], x: '100 ml es la quinta parte de 500 ml: 20 ÷ 5 = 4 g.' },
    { id: 'E-c1', t: 'c', q: '"Los resultados sugieren que el nuevo fertilizante aumenta la cosecha, pero se necesitan más pruebas." Esto quiere decir…', o: ['que hay indicios, pero todavía no es seguro', 'que está comprobado', 'que no funciona', 'que ya se vende'], x: '"Sugieren" y "se necesitan más pruebas" marcan que aún no hay certeza.' },
    { id: 'E-c2', t: 'c', q: 'En un pueblo subieron al mismo tiempo las ventas de helado y los casos de insolación. ¿Qué es lo más razonable?', o: ['Las dos cosas pueden deberse al calor', 'El helado causa insolación', 'La insolación hace comprar helado', 'No tienen ninguna relación posible'], x: 'Que dos cosas suban juntas no quiere decir que una cause la otra. Aquí las dos se explican por el calor.' },
    { id: 'E-c3', t: 'c', q: '¿Cuál de estas oraciones es un HECHO?', o: ['El agua pura hierve a 100 °C al nivel del mar', 'La química es la ciencia más difícil', 'Los experimentos son aburridos', 'Todos deberían estudiar física'], x: 'El punto de ebullición se puede medir. Lo demás son opiniones.' },
    { id: 'E-j1', t: 'j', q: 'En el laboratorio, tus resultados no salen como esperabas.', o: ['Registras los datos tal como salieron y revisas el procedimiento', 'Cambias los números para que cuadren', 'Borras el experimento', 'Copias los datos de otro equipo'], x: 'Un resultado inesperado también es información. Alterar datos invalida todo el trabajo.' },
    { id: 'E-j2', t: 'j', q: 'Un productor te pide aplicar más plaguicida del indicado para "asegurar" la cosecha.', o: ['Le explicas los riesgos y sigues la dosis de la etiqueta', 'Aplicas el doble', 'Aplicas lo que pida sin decir nada', 'Te niegas a volver a trabajar con él'], x: 'La dosis de la etiqueta protege la salud y el suelo. Explicar el porqué ayuda a que el productor lo entienda.' },
    { id: 'E-j3', t: 'j', q: 'Tu compañero de investigación no anota sus mediciones.', o: ['Acuerdan una bitácora común y la revisan juntos cada sesión', 'Inventas sus datos', 'Lo reportas sin hablar con él', 'Haces todo tú sin decirle'], x: 'Un acuerdo claro resuelve el problema y mantiene confiables los datos del equipo.' },
  ]),
];
