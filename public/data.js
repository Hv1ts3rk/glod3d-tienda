// Product catalog
window.PRODUCTS = [
  {
    id: 'toad',
    name: 'Lámpara Toad',
    cat: 'lamparas',
    catLabel: 'Lámparas',
    price: 38000,
    bg: 'card-art-bg-3',
    tag: 'Más vendido',
    colors: ['#0a1f4d','#ffffff','#1a1a1a','#8a92a3'],
    shape: 'toad',
    desc: 'Lámpara escultural inspirada en hongos del bosque. Impresión 3D en PLA biodegradable con difusor cálido. Cable textil de 1,8 m con interruptor en línea.',
    specs: { 'Altura': '24 cm', 'Diámetro': '18 cm', 'Material': 'PLA premium', 'Tensión': '220V', 'Lámpara': 'E14 LED 5W (incluida)', 'Cable': 'Textil 1,8 m' },
  },
  {
    id: 'laser',
    name: 'Lámpara Laser',
    cat: 'lamparas',
    catLabel: 'Lámparas',
    price: 38000,
    bg: 'card-art-bg-2',
    tag: 'Nuevo',
    colors: ['#0a1f4d','#ffffff','#1a1a1a','#8a92a3'],
    shape: 'laser',
    desc: 'Diseño geométrico futurista con cortes láser virtuales que proyectan patrones de luz sobre las paredes. Para escritorios y mesas auxiliares.',
    specs: { 'Altura': '32 cm', 'Diámetro': '14 cm', 'Material': 'PETG translúcido', 'Tensión': '220V', 'Lámpara': 'E14 LED 7W (incluida)', 'Cable': 'Textil 1,8 m' },
  },
  {
    id: 'anemona',
    name: 'Lámpara Anémona',
    cat: 'lamparas',
    catLabel: 'Lámparas',
    price: 38000,
    bg: 'card-art-bg-4',
    tag: null,
    colors: ['#ffffff','#0a1f4d','#1a1a1a','#8a92a3'],
    shape: 'anemona',
    desc: 'Tentáculos orgánicos que emergen como una anémona marina. Cada pieza se imprime en una sola corrida de 28 horas. Pieza de conversación.',
    specs: { 'Altura': '28 cm', 'Diámetro': '22 cm', 'Material': 'PLA Silk', 'Tensión': '220V', 'Lámpara': 'E27 LED 9W (incluida)', 'Cable': 'Textil 2 m' },
  },
  {
    id: 'frey',
    name: 'Lámpara Frey',
    cat: 'lamparas',
    catLabel: 'Lámparas',
    price: 34000,
    bg: 'card-art-bg-1',
    tag: 'Oferta',
    colors: ['#1a1a1a','#ffffff','#0a1f4d','#8a92a3'],
    shape: 'frey',
    desc: 'Diseño minimalista de líneas suaves. Inspirada en las luminarias escandinavas. Combina con cualquier ambiente.',
    specs: { 'Altura': '20 cm', 'Diámetro': '20 cm', 'Material': 'PLA Mate', 'Tensión': '220V', 'Lámpara': 'E27 LED 7W (incluida)', 'Cable': 'Textil 1,8 m' },
  },
  {
    id: 'figura-1',
    name: 'Maceta Hex',
    cat: 'figuras',
    catLabel: 'Figuras',
    price: 8500,
    bg: 'card-art-bg-6',
    tag: null,
    colors: ['#0a1f4d','#1a1a1a','#ffffff'],
    shape: 'maceta',
    desc: 'Maceta geométrica hexagonal con plato integrado. Pensada para suculentas y cactus pequeños.',
    specs: { 'Altura': '8 cm', 'Diámetro': '10 cm', 'Material': 'PLA + recubrimiento', 'Drenaje': 'Sí, con plato', 'Apto exterior': 'Bajo techo' },
  },
  {
    id: 'figura-2',
    name: 'Portavelas Wave',
    cat: 'figuras',
    catLabel: 'Figuras',
    price: 6900,
    bg: 'card-art-bg-5',
    tag: null,
    colors: ['#1a1a1a','#0a1f4d','#ffffff','#8a92a3'],
    shape: 'wave',
    desc: 'Portavelas con superficie ondulada que difracta la luz. Para velas de té estándar.',
    specs: { 'Altura': '6 cm', 'Diámetro': '8 cm', 'Material': 'PLA premium', 'Compatible': 'Velas de té' },
  },
  {
    id: 'figura-3',
    name: 'Vaso Geométrico',
    cat: 'figuras',
    catLabel: 'Figuras',
    price: 11200,
    bg: 'card-art-bg-3',
    tag: null,
    colors: ['#ffffff','#0a1f4d','#1a1a1a'],
    shape: 'vaso',
    desc: 'Vaso decorativo de líneas facetadas. No apto para líquidos — uso ornamental.',
    specs: { 'Altura': '18 cm', 'Diámetro': '8 cm', 'Material': 'PLA Silk', 'Uso': 'Decorativo' },
  },
  {
    id: 'figura-4',
    name: 'Organizador Modular',
    cat: 'figuras',
    catLabel: 'Figuras',
    price: 14500,
    bg: 'card-art-bg-2',
    tag: 'Combo',
    colors: ['#0a1f4d','#1a1a1a','#ffffff','#8a92a3'],
    shape: 'organizer',
    desc: 'Set de 3 piezas modulares apilables. Para escritorio o mesa de luz.',
    specs: { 'Piezas': '3 módulos', 'Altura': '6+6+6 cm', 'Material': 'PLA mate', 'Sistema': 'Apilable' },
  },
];

window.MATERIALS = [
  { id: 'pla', nm: 'PLA', ds: 'Económico, biodegradable', mult: 1.0 },
  { id: 'petg', nm: 'PETG', ds: 'Resistente, traslúcido', mult: 1.3 },
  { id: 'abs', nm: 'ABS', ds: 'Alta resistencia térmica', mult: 1.4 },
  { id: 'tpu', nm: 'TPU', ds: 'Flexible, gomoso', mult: 1.6 },
  { id: 'silk', nm: 'PLA Silk', ds: 'Acabado satinado', mult: 1.2 },
  { id: 'wood', nm: 'PLA Wood', ds: 'Aspecto madera', mult: 1.35 },
];

window.FILAMENT_COLORS = [
  { hex: '#0a1f4d', nm: 'Azul GLÖD' },
  { hex: '#1a3a8a', nm: 'Azul claro' },
  { hex: '#ffffff', nm: 'Blanco' },
  { hex: '#e6eaf0', nm: 'Blanco hueso' },
  { hex: '#8a92a3', nm: 'Gris claro' },
  { hex: '#5a6478', nm: 'Gris medio' },
  { hex: '#2a3344', nm: 'Gris oscuro' },
  { hex: '#1a1a1a', nm: 'Negro' },
];

// Reviews — testimonios de clientes
window.REVIEWS = [
  { id: 1, name: 'Camila R.', loc: 'Palermo, CABA', stars: 5, date: 'Hace 3 días', product: 'Lámpara Toad',
    text: 'La calidad superó mis expectativas. Llegó perfectamente embalada en 4 días. La luz es súper cálida y el acabado mate del PLA queda increíble en mi escritorio.', verified: true },
  { id: 2, name: 'Martín G.', loc: 'Córdoba Capital', stars: 5, date: 'Hace 1 semana', product: 'Lámpara Anémona',
    text: 'Pedí la Anémona en negro y es una pieza de conversación. Todos los que vienen a casa preguntan dónde la compré. Andreani la entregó en 6 días al interior.', verified: true },
  { id: 3, name: 'Florencia M.', loc: 'Rosario, Santa Fe', stars: 5, date: 'Hace 2 semanas', product: 'Organizador Modular',
    text: 'Excelente atención por WhatsApp, me ayudaron a elegir el color. El sistema apilable es genial para mi escritorio. Volveré a comprar.', verified: true },
  { id: 4, name: 'Diego A.', loc: 'Mendoza', stars: 4, date: 'Hace 3 semanas', product: 'Lámpara Frey',
    text: 'Muy buena relación precio-calidad. La lámpara es exactamente como las fotos. Una estrella menos porque tardó un día más de lo estimado, pero nada grave.', verified: true },
  { id: 5, name: 'Sofía L.', loc: 'La Plata, BA', stars: 5, date: 'Hace 1 mes', product: 'Impresión personalizada',
    text: 'Mandé un STL de un repuesto y me lo imprimieron en 48 hs. La cotización fue clarísima y el resultado, perfecto. 100% recomendado.', verified: true },
  { id: 6, name: 'Nicolás P.', loc: 'Mar del Plata, BA', stars: 5, date: 'Hace 1 mes', product: 'Lámpara Laser',
    text: 'Increíble el detalle de los cortes. La proyección que hace en la pared es hipnótica. Llegó por Andreani sin un rasguño.', verified: true },
];

// Argentina shipping zones (simplified by CP prefix)
window.SHIPPING = (cp) => {
  const n = parseInt(String(cp).slice(0,4) || '0', 10);
  if (!n) return null;
  // CABA: 1000-1499
  if (n >= 1000 && n <= 1499) return { zone: 'CABA', options: [
    { id: 'moto', name: 'Moto cadetería', eta: 'Hoy o mañana', price: 4500 },
    { id: 'andreani', name: 'Andreani Sucursal', eta: '2–3 días hábiles', price: 5800 },
    { id: 'correo', name: 'Correo Argentino', eta: '4–6 días hábiles', price: 4200 },
  ]};
  // GBA: 1600-1900
  if (n >= 1600 && n <= 1900) return { zone: 'GBA', options: [
    { id: 'andreani', name: 'Andreani a domicilio', eta: '3–5 días hábiles', price: 6900 },
    { id: 'correo', name: 'Correo Argentino', eta: '4–7 días hábiles', price: 5400 },
  ]};
  // Resto del país
  return { zone: 'Resto del país', options: [
    { id: 'andreani', name: 'Andreani Sucursal', eta: '5–8 días hábiles', price: 9800 },
    { id: 'correo', name: 'Correo Argentino', eta: '7–12 días hábiles', price: 7500 },
  ]};
};

window.fmt = (n) => '$' + n.toLocaleString('es-AR');

// ---------- CONFIG ----------
// Cambiar MODE a 'live' cuando esté el backend en Vercel funcionando.
// En 'demo' simula pagos y envíos (lo que ves en este preview).
// En 'live' llama a /api/create-preference y /api/cotizar-envio reales.
window.GLOD_CONFIG = {
  MODE: 'demo',                                 // 'demo' | 'live'
  API_BASE: '',                                 // '' = mismo dominio (Vercel). Ej en local: 'http://localhost:3000'
  MP_PUBLIC_KEY: '',                            // tu Public Key de MP (no es secreta — solo para SDK frontend)
  WA_NUMBER: '5491155553D3D',                   // WhatsApp para CTAs (sin +)
  EMAIL: 'hola@glod3d.com.ar',
};
