// Simulador de examen de admisión BUAP (práctica tipo EXANI-II).
// 50 reactivos, 10 por área, pasados del proyecto simulador-examen-bgo
// (src/data/examQuestions.ts) el 11-dic-2026 con dos arreglos: la 14 tenía
// dos opciones correctas (3/12 y 1/4) y la 47 ubicaba la Revolución
// Industrial solo en el siglo XIX.
// `a` es el índice (0 a 3) de la opción correcta.

export const AREAS = ["Matemáticas", "Estadística", "Física", "Química", "Historia"] as const;

export interface ReactivoBuap { area: string; q: string; o: string[]; a: number; exp: string }

export const REACTIVOS: ReactivoBuap[] = [
  {
    "area": "Matemáticas",
    "q": "¿Cuál es el resultado de la expresión: 3 + 5 * (2 - 8)?",
    "o": [
      "-48",
      "-27",
      "-30",
      "-15"
    ],
    "a": 1,
    "exp": "Por jerarquía de operaciones, primero se resuelve el paréntesis (2 - 8 = -6), luego la multiplicación (5 * -6 = -30), y finalmente la suma (3 - 30 = -27)."
  },
  {
    "area": "Matemáticas",
    "q": "Resuelve el siguiente sistema de ecuaciones: 2x + y = 7 y x - y = 2.",
    "o": [
      "x=3, y=1",
      "x=2, y=3",
      "x=1, y=5",
      "x=4, y=-1"
    ],
    "a": 0,
    "exp": "Sumando ambas ecuaciones se elimina la 'y': (2x + x) + (y - y) = 7 + 2 -> 3x = 9 -> x = 3. Sustituyendo en la segunda: 3 - y = 2 -> y = 1."
  },
  {
    "area": "Matemáticas",
    "q": "¿Cuál es la derivada de la función f(x) = 3x² + 5x - 2?",
    "o": [
      "6x + 5",
      "3x + 5",
      "6x - 2",
      "x² + 5"
    ],
    "a": 0,
    "exp": "Usando la regla de la potencia: d/dx(3x²) = 6x, d/dx(5x) = 5, y la derivada de una constante (-2) es 0."
  },
  {
    "area": "Matemáticas",
    "q": "Si el perímetro de un cuadrado es 36 cm, ¿cuál es su área?",
    "o": [
      "36 cm²",
      "81 cm²",
      "18 cm²",
      "24 cm²"
    ],
    "a": 1,
    "exp": "Un cuadrado tiene 4 lados iguales, por lo que cada lado mide 36 / 4 = 9 cm. El área es lado x lado, 9 x 9 = 81 cm²."
  },
  {
    "area": "Matemáticas",
    "q": "Encuentra el valor de x en la ecuación log₂(x) = 3.",
    "o": [
      "6",
      "8",
      "9",
      "5"
    ],
    "a": 1,
    "exp": "Por definición de logaritmo, si log_b(a) = c, entonces b^c = a. Así, 2³ = 8."
  },
  {
    "area": "Matemáticas",
    "q": "¿Cuál es el valor del seno de 30 grados?",
    "o": [
      "1",
      "0.5",
      "0.866",
      "0.707"
    ],
    "a": 1,
    "exp": "El seno de 30° o π/6 radianes es exactamente 1/2 o 0.5."
  },
  {
    "area": "Matemáticas",
    "q": "Calcula el volumen de un cilindro de radio 3 cm y altura 5 cm (usa π = 3.14).",
    "o": [
      "141.3 cm³",
      "47.1 cm³",
      "94.2 cm³",
      "70.6 cm³"
    ],
    "a": 0,
    "exp": "Volumen = π * r² * h = 3.14 * (3²) * 5 = 3.14 * 9 * 5 = 3.14 * 45 = 141.3 cm³."
  },
  {
    "area": "Matemáticas",
    "q": "Simplifica la fracción algebraica: (x² - 9) / (x - 3)",
    "o": [
      "x - 3",
      "x + 3",
      "x - 9",
      "x + 9"
    ],
    "a": 1,
    "exp": "El numerador es una diferencia de cuadrados: (x - 3)(x + 3). Al dividir por (x - 3), se cancela y queda x + 3."
  },
  {
    "area": "Matemáticas",
    "q": "Un artículo cuesta $1200 y tiene un descuento del 15%. ¿Cuánto se pagará finalmente?",
    "o": [
      "$1020",
      "$1080",
      "$1000",
      "$1185"
    ],
    "a": 0,
    "exp": "El descuento es de 1200 * 0.15 = 180. Entonces 1200 - 180 = $1020."
  },
  {
    "area": "Matemáticas",
    "q": "¿Cuál es la ecuación de la recta que pasa por (0,2) y tiene una pendiente de 3?",
    "o": [
      "y = 2x + 3",
      "y = 3x + 2",
      "y = 3x - 2",
      "y = 2x - 3"
    ],
    "a": 1,
    "exp": "Usando la ecuación pendiente-ordenada al origen y = mx + b, donde m=3 y la intersección con y es b=2, obtenemos y = 3x + 2."
  },
  {
    "area": "Estadística",
    "q": "En la serie de datos: 5, 8, 8, 12, 14, 15, ¿cuál es la moda?",
    "o": [
      "5",
      "8",
      "12",
      "15"
    ],
    "a": 1,
    "exp": "La moda es el número que más se repite en el conjunto, que en este caso es el 8."
  },
  {
    "area": "Estadística",
    "q": "¿Cuál es la media aritmética de los números 4, 6, 9 y 13?",
    "o": [
      "8",
      "10",
      "7.5",
      "9"
    ],
    "a": 0,
    "exp": "La media es la suma de los valores dividida entre la cantidad de ellos: (4 + 6 + 9 + 13) / 4 = 32 / 4 = 8."
  },
  {
    "area": "Estadística",
    "q": "¿Qué medida de tendencia central es más resistente a valores extremos o atípicos?",
    "o": [
      "Media",
      "Mediana",
      "Moda",
      "Varianza"
    ],
    "a": 1,
    "exp": "La mediana es la posición central, por lo que un valor muy alto o muy bajo en los extremos no altera su posición significativamente."
  },
  {
    "area": "Estadística",
    "q": "En una caja hay 4 bolas rojas, 3 azules y 5 verdes. ¿Cuál es la probabilidad de sacar una bola azul?",
    "o": [
      "1/4",
      "5/12",
      "1/3",
      "3/5"
    ],
    "a": 0,
    "exp": "Hay 4 + 3 + 5 = 12 bolas y 3 son azules: 3/12, que simplificado es 1/4."
  },
  {
    "area": "Estadística",
    "q": "Si se lanzan dos dados tradicionales, ¿cuál es la probabilidad de que la suma sea 7?",
    "o": [
      "1/6",
      "1/12",
      "1/7",
      "7/36"
    ],
    "a": 0,
    "exp": "Hay 6 combinaciones (1-6, 2-5, 3-4, 4-3, 5-2, 6-1) de un total de 36 combinaciones posibles. 6/36 = 1/6."
  },
  {
    "area": "Estadística",
    "q": "¿Qué gráfico es el más adecuado para representar la distribución de un presupuesto en porcentajes?",
    "o": [
      "Gráfico de barras",
      "Histograma",
      "Gráfico circular o de pastel",
      "Polígono de frecuencias"
    ],
    "a": 2,
    "exp": "El gráfico circular muestra claramente la proporción de cada parte respecto al total (100%)."
  },
  {
    "area": "Estadística",
    "q": "El rango de los datos: 10, 15, 20, 35, 40 es:",
    "o": [
      "30",
      "40",
      "10",
      "25"
    ],
    "a": 0,
    "exp": "El rango es la diferencia entre el valor máximo y el valor mínimo: 40 - 10 = 30."
  },
  {
    "area": "Estadística",
    "q": "¿Cómo se llama la raíz cuadrada de la varianza poblacional?",
    "o": [
      "Desviación estándar",
      "Desviación media",
      "Rango intercuartílico",
      "Coeficiente de variación"
    ],
    "a": 0,
    "exp": "Por definición, la desviación estándar es la medida de dispersión que se obtiene al sacar la raíz cuadrada de la varianza."
  },
  {
    "area": "Estadística",
    "q": "En un examen de 10 preguntas con 4 opciones cada una, la probabilidad de atinar a todas al azar sigue una distribución:",
    "o": [
      "Normal",
      "Poisson",
      "Binomial",
      "Uniforme"
    ],
    "a": 2,
    "exp": "Es binomial porque consiste en una serie de ensayos independientes (10 preguntas) donde cada uno tiene solo dos resultados posibles (acierto o fallo)."
  },
  {
    "area": "Estadística",
    "q": "Si la mediana de un conjunto de datos es 15, significa que:",
    "o": [
      "El dato más común es 15",
      "El promedio es 15",
      "El 50% de los datos es menor o igual a 15",
      "La diferencia entre el mayor y menor es 15"
    ],
    "a": 2,
    "exp": "La mediana divide al conjunto de datos ordenados en dos mitades exactamente iguales."
  },
  {
    "area": "Física",
    "q": "¿Qué magnitud física se define como la cantidad de materia de un cuerpo?",
    "o": [
      "Peso",
      "Masa",
      "Volumen",
      "Densidad"
    ],
    "a": 1,
    "exp": "La masa es la medida de la inercia y cantidad de materia, mientras que el peso es la fuerza con la que la gravedad atrae dicha masa."
  },
  {
    "area": "Física",
    "q": "Según la Segunda Ley de Newton, la fuerza es igual a:",
    "o": [
      "Masa por aceleración",
      "Masa por velocidad",
      "Masa por gravedad",
      "Trabajo por distancia"
    ],
    "a": 0,
    "exp": "F = m * a. La aceleración de un objeto es directamente proporcional a la fuerza neta que actúa sobre él."
  },
  {
    "area": "Física",
    "q": "La unidad de medida de la energía en el Sistema Internacional es:",
    "o": [
      "Newton",
      "Watt",
      "Joule",
      "Pascal"
    ],
    "a": 2,
    "exp": "El Joule (J) es la unidad de trabajo y energía. Es igual a la fuerza de un Newton aplicada a lo largo de un metro."
  },
  {
    "area": "Física",
    "q": "Si se sueltan un martillo y una pluma al mismo tiempo en el vacío (sin resistencia del aire), ¿cuál llega primero al suelo?",
    "o": [
      "El martillo",
      "La pluma",
      "Llegan al mismo tiempo",
      "Depende de la altura"
    ],
    "a": 2,
    "exp": "En ausencia de resistencia del aire, todos los objetos caen con la misma aceleración debido a la gravedad."
  },
  {
    "area": "Física",
    "q": "¿Qué ocurre cuando la luz pasa de un medio a otro con diferente densidad óptica, como del aire al agua?",
    "o": [
      "Reflexión",
      "Refracción",
      "Difracción",
      "Dispersión"
    ],
    "a": 1,
    "exp": "La refracción es el cambio de dirección y velocidad que experimenta una onda al pasar de un medio a otro con distinto índice de refracción."
  },
  {
    "area": "Física",
    "q": "El principio de Arquímedes explica el funcionamiento de:",
    "o": [
      "Los aviones",
      "Los submarinos y barcos",
      "Los motores de combustión",
      "Los péndulos"
    ],
    "a": 1,
    "exp": "Establece que todo cuerpo sumergido experimenta un empuje vertical hacia arriba igual al peso del fluido desalojado, lo cual explica la flotabilidad."
  },
  {
    "area": "Física",
    "q": "La transferencia de calor a través del contacto directo de dos cuerpos a diferentes temperaturas se llama:",
    "o": [
      "Conducción",
      "Convección",
      "Radiación",
      "Sublimación"
    ],
    "a": 0,
    "exp": "La conducción es la transferencia térmica que ocurre por colisiones moleculares directas."
  },
  {
    "area": "Física",
    "q": "En un circuito en serie de 3 resistencias, ¿qué magnitud es la misma para todas las resistencias?",
    "o": [
      "El voltaje",
      "La corriente",
      "La potencia",
      "La resistencia"
    ],
    "a": 1,
    "exp": "En un circuito en serie solo hay un camino para los electrones, por lo que la corriente (Amperes) es idéntica en todos los componentes."
  },
  {
    "area": "Física",
    "q": "¿Cuál es la velocidad aproximada de la luz en el vacío?",
    "o": [
      "300,000 km/s",
      "30,000 km/s",
      "343 m/s",
      "150,000 km/s"
    ],
    "a": 0,
    "exp": "Es exactamente 299,792,458 m/s, pero se redondea comúnmente a 300,000 km/s."
  },
  {
    "area": "Física",
    "q": "La energía que posee un cuerpo debido a su posición o altura respecto a un sistema de referencia se llama:",
    "o": [
      "Cinética",
      "Potencial gravitatoria",
      "Elástica",
      "Térmica"
    ],
    "a": 1,
    "exp": "La energía potencial gravitatoria se calcula como m*g*h, donde 'h' es la altura."
  },
  {
    "area": "Química",
    "q": "Partícula subatómica con carga positiva que se encuentra en el núcleo atómico:",
    "o": [
      "Electrón",
      "Neutrón",
      "Protón",
      "Fotón"
    ],
    "a": 2,
    "exp": "El protón tiene carga positiva (+1) y, junto con los neutrones, forma el núcleo de un átomo."
  },
  {
    "area": "Química",
    "q": "En la tabla periódica, los elementos de un mismo grupo (columna) tienen:",
    "o": [
      "Igual número de protones",
      "Igual masa atómica",
      "Propiedades químicas similares",
      "El mismo estado de agregación"
    ],
    "a": 2,
    "exp": "Los elementos de un mismo grupo tienen la misma configuración de electrones de valencia, por lo que reaccionan químicamente de manera similar."
  },
  {
    "area": "Química",
    "q": "Un pH de 3 indica que una disolución es:",
    "o": [
      "Ácida",
      "Básica o Alcalina",
      "Neutra",
      "Salina"
    ],
    "a": 0,
    "exp": "En la escala de pH, los valores de 0 a menos de 7 son ácidos. 7 es neutro y más de 7 es básico."
  },
  {
    "area": "Química",
    "q": "¿Qué tipo de enlace se forma cuando se comparten pares de electrones entre dos átomos no metálicos?",
    "o": [
      "Enlace Iónico",
      "Enlace Covalente",
      "Enlace Metálico",
      "Puente de Hidrógeno"
    ],
    "a": 1,
    "exp": "El enlace covalente se caracteriza por la compartición equitativa o desigual de electrones entre átomos de elementos no metales."
  },
  {
    "area": "Química",
    "q": "La fórmula química H₂SO₄ corresponde a:",
    "o": [
      "Ácido Clorhídrico",
      "Ácido Sulfúrico",
      "Sulfato de sodio",
      "Ácido Nítrico"
    ],
    "a": 1,
    "exp": "El H₂SO₄ es el compuesto conocido como ácido sulfúrico."
  },
  {
    "area": "Química",
    "q": "Reacción química donde una sustancia se combina rápidamente con el oxígeno, liberando luz y calor:",
    "o": [
      "Neutralización",
      "Oxidación lenta",
      "Combustión",
      "Electrólisis"
    ],
    "a": 2,
    "exp": "La combustión es una oxidación rápida exotérmica que requiere combustible, comburente (oxígeno) y energía de activación."
  },
  {
    "area": "Química",
    "q": "Las proteínas están formadas por cadenas largas de moléculas más pequeñas llamadas:",
    "o": [
      "Ácidos grasos",
      "Monosacáridos",
      "Aminoácidos",
      "Nucleótidos"
    ],
    "a": 2,
    "exp": "Los aminoácidos se unen mediante enlaces peptídicos para formar las estructuras complejas de las proteínas."
  },
  {
    "area": "Química",
    "q": "Proceso por el cual una sustancia sólida pasa directamente al estado gaseoso sin ser líquido:",
    "o": [
      "Fusión",
      "Sublimación",
      "Evaporación",
      "Condensación"
    ],
    "a": 1,
    "exp": "La sublimación ocurre en ciertas condiciones de presión y temperatura, como es el caso del hielo seco (CO₂ sólido)."
  },
  {
    "area": "Química",
    "q": "¿Cuál es el elemento más abundante en el universo?",
    "o": [
      "Oxígeno",
      "Carbono",
      "Hidrógeno",
      "Helio"
    ],
    "a": 2,
    "exp": "El hidrógeno es el elemento más ligero y abundante, constituyendo la mayor parte de las estrellas y el universo observable."
  },
  {
    "area": "Química",
    "q": "En una disolución de sal en agua, el agua es el:",
    "o": [
      "Soluto",
      "Disolvente",
      "Precipitado",
      "Catalizador"
    ],
    "a": 1,
    "exp": "El disolvente es la sustancia que se encuentra en mayor proporción y disuelve al soluto (la sal)."
  },
  {
    "area": "Historia",
    "q": "Movimiento cultural e intelectual europeo del siglo XVIII que enfatizaba la razón y el pensamiento crítico:",
    "o": [
      "Renacimiento",
      "Romanticismo",
      "Ilustración",
      "Reforma"
    ],
    "a": 2,
    "exp": "La Ilustración ('El Siglo de las Luces') sentó las bases ideológicas de las revoluciones burguesas."
  },
  {
    "area": "Historia",
    "q": "¿En qué año inició la Revolución Francesa con la Toma de la Bastilla?",
    "o": [
      "1776",
      "1789",
      "1810",
      "1914"
    ],
    "a": 1,
    "exp": "El 14 de julio de 1789 el pueblo de París asaltó la fortaleza de la Bastilla, marcando el inicio de la Revolución."
  },
  {
    "area": "Historia",
    "q": "En la historia de México, ¿quién promulgó las Leyes de Reforma?",
    "o": [
      "Porfirio Díaz",
      "Benito Juárez",
      "Miguel Hidalgo",
      "Francisco I. Madero"
    ],
    "a": 1,
    "exp": "Benito Juárez y otros liberales promulgaron las leyes que separaron la Iglesia del Estado en el siglo XIX."
  },
  {
    "area": "Historia",
    "q": "Conflicto global que tuvo lugar entre 1939 y 1945:",
    "o": [
      "Primera Guerra Mundial",
      "Guerra de Vietnam",
      "Guerra Fría",
      "Segunda Guerra Mundial"
    ],
    "a": 3,
    "exp": "La Segunda Guerra Mundial comenzó con la invasión de Polonia en 1939 y terminó con la rendición de Japón en 1945."
  },
  {
    "area": "Historia",
    "q": "¿Qué imperio antiguo construyó el Coliseo y dejó como gran legado el Derecho?",
    "o": [
      "Imperio Griego",
      "Imperio Romano",
      "Imperio Persa",
      "Imperio Egipcio"
    ],
    "a": 1,
    "exp": "El Imperio Romano fue fundamental para el desarrollo de la arquitectura, infraestructura y sistemas jurídicos occidentales."
  },
  {
    "area": "Historia",
    "q": "Documento en el que José María Morelos y Pavón plasmó los sentimientos de la nación en 1813:",
    "o": [
      "Plan de Iguala",
      "Constitución de 1824",
      "Sentimientos de la Nación",
      "Plan de Ayala"
    ],
    "a": 2,
    "exp": "Morelos expuso este documento en el Congreso de Chilpancingo para establecer la independencia y abolición de la esclavitud."
  },
  {
    "area": "Historia",
    "q": "Fenómeno económico de los siglos XVIII y XIX caracterizado por la invención de la máquina de vapor y el surgimiento de fábricas:",
    "o": [
      "Revolución Industrial",
      "Capitalismo mercantil",
      "Feudalismo",
      "Guerra de Secesión"
    ],
    "a": 0,
    "exp": "Originada en Inglaterra, transformó las sociedades agrícolas en industriales."
  },
  {
    "area": "Historia",
    "q": "¿Qué suceso marcó el fin de la Edad Media occidental en 1453?",
    "o": [
      "El descubrimiento de América",
      "La caída del Imperio Romano de Oriente (Constantinopla)",
      "La invención de la imprenta",
      "La Revolución Francesa"
    ],
    "a": 1,
    "exp": "La toma de Constantinopla por los turcos otomanos marca convencionalmente la transición de la Edad Media a la Edad Moderna."
  },
  {
    "area": "Historia",
    "q": "¿Quiénes fueron los países miembros principales del Eje durante la Segunda Guerra Mundial?",
    "o": [
      "EUA, URSS, Gran Bretaña",
      "Alemania, Italia, Japón",
      "Alemania, URSS, España",
      "Italia, Francia, Japón"
    ],
    "a": 1,
    "exp": "Las potencias del Eje eran el Tercer Reich alemán, la Italia fascista y el Imperio de Japón."
  },
  {
    "area": "Historia",
    "q": "Cultura mesoamericana conocida como la 'Cultura Madre' y por esculpir cabezas colosales:",
    "o": [
      "Maya",
      "Azteca",
      "Olmeca",
      "Zapoteca"
    ],
    "a": 2,
    "exp": "Los Olmecas florecieron durante el periodo preclásico en Veracruz y Tabasco."
  }
];

export const MINUTOS = 60;
