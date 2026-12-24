// Datos del negocio y catálogo. Para cambiar un precio, un texto o una cuenta, edita solo este archivo.
export const negocio = {
  nombre: 'Productos Bio Infinity',
  whatsapp: '573133315703',
  telefono: '(+57) 313 331 5703',
  email: 'ventas@productosbioinfinity.com',
  ciudad: 'Bogotá – Colombia',
  instagram: 'https://www.instagram.com/productosbioinfinity',
};

export const cuentas = [
  { nombre: 'Bancolombia (Ahorros)', numero: '299 617 371 07', logo: '/img/bancolombia.webp' },
  { nombre: 'DaviPlata', numero: '304 573 7547', logo: '/img/daviplata.webp' },
  { nombre: 'Nequi', numero: '304 573 7547', logo: '/img/nequi.webp' },
  { nombre: 'Bre-B', numero: '304 573 7547', logo: '/img/breb.webp' },
];

export const leyenda =
  'Este producto es un suplemento dietario, no es un medicamento y no suple una alimentación equilibrada.';

export const wa = (texto: string) => `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`;
export const pesos = (n: number) => '$ ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

type Imagen = { src: string; alt: string };
export type Producto = {
  slug: string; nombre: string; corto: string; categoria: string; precio: number;
  imagenes: Imagen[]; resumen: string; intro: string; descripcion: string; sellos?: string[];
};

export const productos: Producto[] = [
  {
    slug: 'complex',
    nombre: 'Complex Bio Infinity',
    corto: 'Complex',
    categoria: 'Dietarios',
    precio: 269900,
    imagenes: [{ src: '/img/complex.webp', alt: 'Frasco gotero de Complex Bio Infinity de 60 ml' }],
    resumen: 'Gotas sublinguales con vitaminas B2, B5, B6 y B12 y extractos naturales. Elaborado en EE. UU. Envío gratis en Colombia.',
    intro: `<p><strong>Impulsa tu metabolismo y eleva tu energía vital al máximo nivel.</strong> Descubre <strong>Complex Bio Infinity</strong>, una fórmula líquida sublingual de absorción ultrarrápida diseñada para transformar tu bienestar diario. Importado directamente desde Estados Unidos, este suplemento <em>premium</em> combina la pureza de las vitaminas del complejo B con una exclusiva mezcla botánica que incluye Garcinia Cambogia, Raíz de Maca, Guaraná y Té Verde.</p>
<p>Un aliado estratégico para tu cuerpo: 100% libre de hormonas, sin alcohol y sin gluten. Calidad norteamericana de primer nivel, ahora en Colombia. ¡Potencia tu mejor versión en solo unas gotas!</p>`,
    descripcion: `<h2>Tu dosis diaria de vitalidad y equilibrio</h2>
<p>En Bio Infinity sabemos que tu cuerpo exige lo mejor para rendir al máximo. Por eso, hemos traído a Colombia Complex Bio Infinity, un suplemento dietario líquido de grado superior, meticulosamente formulado en laboratorios de EE. UU. bajo los más estrictos estándares de calidad (certificación GMP e instalaciones registradas ante la FDA).</p>
<p>Nuestra fórmula sinérgica está diseñada para quienes buscan un apoyo natural y efectivo para su metabolismo, control de peso y niveles de energía, todo en un formato de gotas sublinguales que garantiza una absorción rápida y una biodisponibilidad superior a las cápsulas tradicionales.</p>
<h2>¿Qué hace único a Complex Bio Infinity?</h2>
<p>El secreto de nuestra fórmula radica en la combinación exacta de vitaminas esenciales y un poderoso complejo de extractos naturales:</p>
<ul>
<li><strong>Energía y metabolismo activo (complejo B):</strong> Enriquecido con vitaminas B2, B5, B6 y B12 (metilcobalamina de alta calidad) que ayudan a convertir los alimentos en energía celular, combatiendo la fatiga y el cansancio diario.</li>
<li><strong>Control y equilibrio natural:</strong> Incorpora extractos reconocidos mundialmente como la Garcinia Cambogia y el Mango Africano, ideales para acompañar tus objetivos de bienestar y nutrición.</li>
<li><strong>Termogénesis y vitalidad:</strong> El poder del Té Verde, la semilla de Guaraná y el Capsicum (pimienta de cayena) trabajan en sinergia para encender tu metabolismo de forma natural.</li>
<li><strong>Rendimiento físico y mental:</strong> Gracias a los adaptógenos como la Raíz de Maca, el Ginseng Siberiano (Eleuthero) y el Ginseng Panax, tu cuerpo estará mejor preparado para manejar el estrés y rendir durante todo el día.</li>
<li><strong>Defensa y protección antioxidante:</strong> Complementado con Semilla de Uva, Toronja y Astrágalo para un soporte integral de tus defensas.</li>
</ul>
<h2>Una fórmula limpia y segura</h2>
<ul><li>Libre de hormonas</li><li>Sin alcohol</li><li>Libre de gluten</li><li>Endulzado naturalmente con Stevia y Xilitol</li></ul>
<h2>Modo de uso sugerido</h2>
<ol>
<li>Agita bien el frasco antes de usar.</li>
<li>Aplica 10 gotas debajo de la lengua, tres veces al día, justo antes de cada comida principal.</li>
<li>Retén las gotas bajo la lengua durante 20 segundos antes de tragar para maximizar su absorción. <em>(Rinde para 60 porciones.)</em></li>
</ol>
<p>Eleva tu estándar. Descubre el poder de una salud infinita con Complex Bio Infinity.</p>`,
    sellos: ['Sin gluten', 'Libre de OGM', 'Libre de hormonas', 'Sin colorantes ni conservantes'],
  },
  {
    slug: 'h2',
    nombre: 'Essential H2',
    corto: 'Essential H2',
    categoria: 'Deportivos',
    precio: 279900,
    imagenes: [
      { src: '/img/essential-h2.webp', alt: 'Frasco de Essential H2, tabletas de hidrógeno molecular' },
      { src: '/img/h2-vaso.webp', alt: 'Essential H2 junto a un vaso de agua con la tableta disuelta' },
      { src: '/img/h2-caja.webp', alt: 'Caja y frasco de Essential H2' },
      { src: '/img/h2-frascos.webp', alt: 'Tres caras del frasco de Essential H2 con la información nutricional' },
    ],
    resumen: 'Tabletas efervescentes de hidrógeno molecular con nanoburbujas, 10 PPM. Envío gratis en Colombia.',
    intro: `<p><strong>El H₂ (hidrógeno)</strong> es el elemento más abundante del universo y esencial para el correcto funcionamiento del cuerpo humano. El hidrógeno molecular ofrece una amplia gama de beneficios, y estudios demuestran su impacto positivo en la función metabólica.</p>
<p>El hidrógeno molecular puede ayudar a:</p>
<ul><li>Apoyar la salud celular óptima y la respuesta inflamatoria</li><li>Mejorar la hidratación celular</li><li>Prevenir el estrés celular que contribuye a la obesidad</li><li>Promover la salud cerebral y la cognición</li><li>Mejorar la calidad del sueño</li><li>Apoyar el rendimiento atlético y la recuperación</li></ul>`,
    descripcion: `<p>Lleva tu hidratación al siguiente nivel con Essential H2. Utilizando una tecnología patentada de nanoburbujas, estas tabletas efervescentes crean la mayor concentración de hidrógeno molecular biodisponible en el mercado. Diseñado para combatir el estrés oxidativo y optimizar tu funcionamiento celular desde la primera toma.</p>
<h2>¿Por qué Essential H2?</h2>
<ul>
<li><strong>Máxima potencia:</strong> 10 PPM (partes por millón), una de las concentraciones más altas y efectivas del mundo.</li>
<li><strong>Tecnología de nanoburbujas:</strong> Sistema patentado que asegura que el hidrógeno se mantenga en el agua el tiempo suficiente para ser absorbido por tus células.</li>
<li><strong>Absorción celular:</strong> El hidrógeno es la molécula más pequeña del universo, lo que le permite penetrar profundamente en las células y la mitocondria.</li>
<li><strong>Sin sabor:</strong> Transforma tu agua común en una bebida funcional sin alterar su sabor.</li>
</ul>
<h2>Beneficios principales</h2>
<ul>
<li><strong>Protección antioxidante:</strong> Ayuda a neutralizar los radicales libres y reducir el estrés oxidativo.</li>
<li><strong>Energía y vitalidad:</strong> Apoya la función metabólica y la salud mitocondrial (la «central de energía» de tus células).</li>
<li><strong>Recuperación deportiva:</strong> Ideal para deportistas; ayuda a reducir la inflamación y acelera la recuperación tras el ejercicio intenso.</li>
<li><strong>Claridad mental:</strong> Favorece la salud cognitiva y puede mejorar la calidad del sueño y el estado de ánimo.</li>
<li><strong>Hidratación celular profunda:</strong> Mejora la forma en que tu cuerpo utiliza el agua a nivel sistémico.</li>
</ul>
<h2>Modo de uso</h2>
<p>Para obtener el máximo beneficio de la tecnología de nanoburbujas:</p>
<ol>
<li>Disuelve 1 tableta en un vaso de agua (350 - 450 ml).</li>
<li>Espera a que se disuelva completamente (aproximadamente 1 minuto).</li>
<li>Consúmelo inmediatamente para asegurar que aprovechas la máxima concentración de hidrógeno antes de que se disipe.</li>
</ol>`,
  },
  {
    slug: 'kit-bio-infinity',
    nombre: 'Kit Bio Infinity',
    corto: 'Kit Bio Infinity',
    categoria: 'Kits',
    precio: 490000,
    imagenes: [{ src: '/img/kit.webp', alt: 'Kit Bio Infinity: Complex Bio Infinity y Essential H2' }],
    resumen: 'Complex Bio Infinity y Essential H2 juntos, a un precio menor que por separado. Envío gratis en Colombia.',
    intro: `<p>Lleva tu bienestar al siguiente nivel con la combinación perfecta de ciencia y naturaleza. Este exclusivo kit une el poder antioxidante del <strong>Essential H2</strong> con la fórmula multiorgánica avanzada de <strong>Complex Bio Infinity</strong>. Juntos, crean un ecosistema interno diseñado para protegerte, nutrirte y potenciar tu vitalidad diaria.</p>`,
    descripcion: `<h2>¿Qué incluye el Kit Bio Infinity?</h2>
<h3>1. Complex Bio Infinity</h3>
<p>El pilar de tu nutrición diaria. Este complejo está diseñado para llenar los vacíos nutricionales modernos, apoyando el metabolismo y fortaleciendo el sistema inmunológico.</p>
<ul>
<li><strong>Soporte multisistémico:</strong> Nutrientes esenciales para el corazón, cerebro y articulaciones.</li>
<li><strong>Biodisponibilidad superior:</strong> Formulado para que tu cuerpo realmente absorba lo que consume.</li>
</ul>
<h3>2. Essential H2 (nanoburbujas de hidrógeno)</h3>
<ul>
<li><strong>Antioxidante maestro:</strong> Neutraliza los radicales libres más dañinos.</li>
<li><strong>Recuperación rápida:</strong> Reduce la inflamación y el cansancio muscular.</li>
</ul>
<h2>¿Por qué usar el kit junto?</h2>
<p>Cuando consumes Essential H2 junto a Complex Bio Infinity, ocurre un efecto sinérgico:</p>
<ul>
<li><strong>Limpieza y absorción:</strong> El hidrógeno molecular (H2) reduce el estrés oxidativo en la célula, dejando el «terreno preparado» para que los nutrientes de Complex se absorban y utilicen de manera más eficiente.</li>
<li><strong>Doble escudo:</strong> Mientras el H2 protege tu ADN de daños externos, Complex aporta los bloques de construcción necesarios para la reparación celular.</li>
<li><strong>Rendimiento sin caídas:</strong> Ideal para profesionales de alto rendimiento, deportistas y personas con estilos de vida exigentes que no pueden permitirse fatiga mental o física.</li>
</ul>
<h2>Modo de uso recomendado</h2>
<ul>
<li><strong>En la mañana:</strong> Disuelve una tableta de Essential H2 en 400 ml de agua y tómala inmediatamente en ayunas para «encender» tus células.</li>
<li><strong>Con tu desayuno:</strong> Toma tu dosis de Complex Bio Infinity para asegurar una liberación de energía y nutrientes constante durante todo el día.</li>
</ul>
<h2>Beneficios destacados</h2>
<ul><li>Reducción del estrés oxidativo y cansancio crónico.</li><li>Refuerzo avanzado del sistema inmune.</li><li>Mayor claridad mental y enfoque.</li></ul>`,
  },
];
