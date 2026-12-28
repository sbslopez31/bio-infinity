// Datos del negocio y catálogo. El precio y la disponibilidad que ve el cliente salen del panel; el precio de aquí se usa si el panel no responde.
export const negocio = {
  nombre: 'Productos Bio Infinity',
  whatsapp: '573133315703',
  telefono: '(+57) 313 331 5703',
  email: 'ventas@productosbioinfinity.com',
  ciudad: 'Bogotá – Colombia',
  identificacion: '', // razón social y NIT o cédula, por ejemplo 'Razón social · NIT 000.000.000-0'. Se muestra al pie solo si está escrito.
  instagram: 'https://www.instagram.com/productosbioinfinity',
  facebook: 'https://www.facebook.com/productosbioinfinity/',
};

// Panel donde quedan registrados los pedidos. Vacío = solo WhatsApp.
export const panel = 'https://app-shobs.sbslopez31.workers.dev';

export const cuentas = [
  { nombre: 'Bancolombia (Ahorros)', numero: '299 617 371 07', logo: '/img/bancolombia.webp' },
  { nombre: 'DaviPlata', numero: '304 573 7547', logo: '/img/daviplata.webp' },
  { nombre: 'Nequi', numero: '304 573 7547', logo: '/img/nequi.webp' },
  { nombre: 'Bre-B', numero: '304 573 7547', logo: '/img/breb.webp' },
];

// Pago contra entrega: solo Bogotá y con confirmación previa.
export const contraEntrega = 'Aplican condiciones: disponible solo en Bogotá, según la zona y con coordinación previa por WhatsApp. No cubre Soacha ni otros municipios.';

// Pega aquí los identificadores cuando existan. Vacíos = no se mide nada.
export const medicion = {
  metaPixel: '1235591955806001', // solo números, por ejemplo 123456789012345
  ga4: 'G-HXGLM37DTZ', // Google Analytics
};

export const leyenda =
  'Este producto es un suplemento dietario, no es un medicamento y no suple una alimentación equilibrada. No consumir en estado de embarazo y lactancia. Manténgase fuera del alcance de los niños.';

export const wa = (texto: string) => `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`;
export const pesos = (n: number) => '$ ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

type Imagen = { src: string; alt: string };
export type Producto = {
  slug: string; id: string; // id: número del producto en el panel
  nombre: string; corto: string; categoria: string; precio: number;
  registro: string; // registro sanitario INVIMA; se muestra solo si está escrito
  imagenes: Imagen[]; resumen: string; lema: string; puntos: string[]; intro: string; descripcion: string; sellos?: string[];
  estado?: 'disponible' | 'agotado' | 'oculto'; // lo dice el panel al abrir la página
};

// Textos descriptivos: qué es, qué contiene y cómo se usa. No agregues efectos sobre la salud
// ni pérdida de peso sin que estén aprobados en el registro sanitario.
export const productos: Producto[] = [
  {
    slug: 'complex',
    id: 'w473',
    nombre: 'Complex Bio Infinity',
    corto: 'Complex',
    categoria: 'Dietarios',
    precio: 269900,
    registro: '',
    imagenes: [{ src: '/img/complex.webp', alt: 'Frasco gotero de Complex Bio Infinity de 60 ml' }],
    resumen: 'Vitaminas del complejo B en gotas sublinguales (B2, B5, B6 y B12) con extractos botánicos. Suplemento dietario de 60 ml con envío gratis en Colombia.',
    lema: 'Vitaminas del complejo B en gotas sublinguales, con vitamina B12 y extractos botánicos.',
    puntos: ['Vitaminas B2, B5, B6 y B12', 'Más de 25 ingredientes', 'Sin gluten y sin alcohol', 'Frasco de 60 ml con gotero'],
    intro: `<p><strong>Complex Bio Infinity</strong> es un suplemento dietario líquido en gotas sublinguales, elaborado en Estados Unidos. Combina vitaminas del complejo B, entre ellas vitamina B12 en forma de metilcobalamina, con una mezcla de extractos botánicos que incluye Garcinia Cambogia, raíz de maca, guaraná y té verde.</p>
<p>Fórmula libre de hormonas, sin alcohol y sin gluten.</p>`,
    descripcion: `<h2>Qué contiene</h2>
<ul>
<li><strong>Vitaminas del complejo B:</strong> B2, B5, B6 y B12 (metilcobalamina).</li>
<li><strong>Extractos de frutas y semillas:</strong> Garcinia Cambogia, mango africano, guaraná, semilla de uva y toronja.</li>
<li><strong>Extractos de plantas y raíces:</strong> té verde, raíz de maca, ginseng siberiano (eleuthero), ginseng Panax, astrágalo y capsicum.</li>
<li><strong>Endulzantes:</strong> stevia y xilitol.</li>
</ul>
<h2>Modo de uso sugerido</h2>
<ol>
<li>Agita bien el frasco antes de usar.</li>
<li>Aplica 10 gotas debajo de la lengua, tres veces al día, antes de cada comida principal.</li>
<li>Retén las gotas bajo la lengua durante 20 segundos antes de tragar.</li>
</ol>
<h2>Antes de consumirlo</h2>
<p>Contiene guaraná, una fuente natural de cafeína. Si tomas medicamentos, tienes alguna condición médica o eres sensible a la cafeína, consulta primero con tu médico.</p>`,
    sellos: ['Sin gluten', 'Libre de OGM', 'Libre de hormonas', 'Sin colorantes ni conservantes'],
  },
  {
    slug: 'h2',
    id: 'w474',
    nombre: 'Essential H2',
    corto: 'Essential H2',
    categoria: 'Deportivos',
    precio: 279900,
    registro: '',
    imagenes: [
      { src: '/img/essential-h2.webp', alt: 'Frasco de Essential H2, tabletas de hidrógeno molecular' },
      { src: '/img/h2-vaso.webp', alt: 'Essential H2 junto a un vaso de agua con la tableta disuelta' },
    ],
    resumen: '30 tabletas efervescentes de hidrógeno molecular con magnesio para preparar agua hidrogenada, sin sabor. Suplemento dietario con envío gratis en Colombia.',
    lema: 'Tabletas de hidrógeno molecular para preparar agua hidrogenada.',
    puntos: ['Frasco con 30 tabletas efervescentes', 'Se disuelve en cerca de 1 minuto', 'Sin sabor', 'Tecnología de nanoburbujas, 10 PPM'],
    intro: `<p><strong>Essential H2</strong> es un suplemento dietario en tabletas efervescentes que liberan hidrógeno molecular (H₂) al disolverse. Con una tableta preparas un vaso de agua hidrogenada en cerca de un minuto.</p>
<p>Su tecnología de nanoburbujas alcanza una concentración de 10 PPM (partes por millón). No tiene sabor, así que puedes tomarlo en tu vaso de agua de siempre.</p>`,
    descripcion: `<h2>Características</h2>
<ul>
<li><strong>Contenido:</strong> 30 tabletas efervescentes; cada una prepara un vaso de agua.</li>
<li><strong>Concentración:</strong> 10 PPM de hidrógeno molecular.</li>
<li><strong>Magnesio:</strong> 80 mg por tableta.</li>
<li><strong>Tecnología de nanoburbujas:</strong> dispersa el hidrógeno en el agua al disolverse la tableta.</li>
<li><strong>Sin sabor:</strong> no altera el sabor del agua.</li>
<li><strong>Práctico:</strong> solo necesitas un vaso de agua.</li>
</ul>
<h2>Modo de uso</h2>
<ol>
<li>Disuelve 1 tableta en un vaso de agua (350 a 450 ml).</li>
<li>Espera a que se disuelva completamente, aproximadamente 1 minuto.</li>
<li>Bébelo de inmediato, antes de que el hidrógeno se disipe.</li>
</ol>
<h2>Antes de consumirlo</h2>
<p>Contiene dextrosa, un tipo de azúcar. Si tienes diabetes, tomas medicamentos o tienes alguna condición médica, consulta primero con tu médico.</p>`,
  },
  {
    slug: 'kit-bio-infinity',
    id: 'w1000',
    nombre: 'Kit Bio Infinity',
    corto: 'Kit Bio Infinity',
    categoria: 'Kits',
    precio: 490000,
    registro: '',
    imagenes: [{ src: '/img/kit.webp', alt: 'Kit Bio Infinity: Complex Bio Infinity y Essential H2' }],
    resumen: 'Complex Bio Infinity y Essential H2 juntos: ahorras $ 59.800 frente a comprarlos por separado. Envío gratis en Colombia.',
    lema: 'Kit de suplementos dietarios: gotas Complex y tabletas Essential H2.',
    puntos: ['1 Complex Bio Infinity de 60 ml', '1 Essential H2 de 30 tabletas', 'Ahorras $ 59.800 frente a comprarlos por separado', 'Un solo envío, gratis'],
    intro: `<p>El <strong>Kit Bio Infinity</strong> reúne nuestros dos productos: las gotas sublinguales <strong>Complex Bio Infinity</strong> y las tabletas efervescentes <strong>Essential H2</strong>.</p>
<p>Comprando el kit ahorras <strong>$ 59.800</strong> frente a llevarlos por separado.</p>`,
    descripcion: `<h2>Qué incluye</h2>
<ul>
<li><strong><a href="/producto/complex/">Complex Bio Infinity</a>:</strong> gotas con vitaminas B2, B5, B6 y B12 y extractos botánicos.</li>
<li><strong><a href="/producto/h2/">Essential H2</a>:</strong> 30 tabletas efervescentes de hidrógeno molecular, sin sabor.</li>
</ul>
<h2>Modo de uso</h2>
<ul>
<li><strong>Essential H2:</strong> disuelve una tableta en 400 ml de agua y bébela de inmediato.</li>
<li><strong>Complex Bio Infinity:</strong> 10 gotas debajo de la lengua, tres veces al día, antes de cada comida principal.</li>
</ul>
<h2>Antes de consumirlo</h2>
<p>Complex contiene guaraná, una fuente natural de cafeína. Si tomas medicamentos, tienes alguna condición médica o eres sensible a la cafeína, consulta primero con tu médico.</p>`,
  },
];

// Lo que se ahorra con el kit frente a comprar los dos por separado.
const precio = (slug: string) => productos.find((p) => p.slug === slug)!.precio;
export const ahorroKit = precio('complex') + precio('h2') - precio('kit-bio-infinity');

// Título en Google de cada producto; también lo usan las páginas de anuncios.
export const tituloProducto: Record<string, string> = {
  complex: 'Complex Bio Infinity: vitaminas del complejo B en gotas',
  h2: 'Essential H2: tabletas de hidrógeno molecular en Colombia',
  'kit-bio-infinity': 'Kit Bio Infinity: gotas Complex y tabletas Essential H2',
};
/** Imagen que aparece al compartir el enlace de un producto. */
export const compartir = (p: Producto) => p.imagenes[0].src.replace(/([^/]+)\.webp$/, 'compartir-$1.jpg');
