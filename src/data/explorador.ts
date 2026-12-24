// Contenido de los exploradores interactivos de producto.
// Vitaminas y magnesio: funciones reconocidas del nutriente en el Reglamento (UE) 432/2012.
// Antes de publicar en la web oficial, confirmar con el laboratorio la cantidad por porción y lo aprobado por el INVIMA. Plantas y frutas: solo qué son y un dato curioso,
// sin efectos sobre la salud. Los ingredientes salen de la ficha y de la etiqueta de cada producto.
export type Ingrediente = { e: string; n: string; g: 'vitaminas' | 'plantas' | 'frutas'; q: string; f?: string; d: string };
export const grupos = [['todos', 'Todos'], ['vitaminas', 'Vitaminas'], ['plantas', 'Plantas y raíces'], ['frutas', 'Frutas y semillas']];
export const ingredientes: Ingrediente[] = [
  { e: 'B12', n: 'Vitamina B12', g: 'vitaminas', q: 'En forma de metilcobalamina.', f: 'Contribuye a reducir el cansancio y la fatiga.', d: 'Es roja, porque es la única vitamina que lleva un metal: el cobalto.' },
  { e: '🍵', n: 'Té verde', g: 'plantas', q: 'Hojas de Camellia sinensis, apenas procesadas.', d: 'Viene de la misma planta que el té negro. Lo que cambia es cómo se trabaja la hoja.' },
  { e: '🌰', n: 'Guaraná', g: 'frutas', q: 'Semilla de una planta de la Amazonía, fuente natural de cafeína.', d: 'Cuando el fruto se abre, parece un ojo que te mira.' },
  { e: 'B6', n: 'Vitamina B6', g: 'vitaminas', q: 'Tu cuerpo la usa a diario para aprovechar las proteínas.', f: 'Contribuye al funcionamiento normal del sistema nervioso.', d: 'Participa en más de 100 reacciones del cuerpo.' },
  { e: '🏔️', n: 'Raíz de maca', g: 'plantas', q: 'Raíz de los Andes, pariente del rábano.', d: 'Crece cerca de los 4.000 metros de altura, donde casi ningún otro cultivo resiste.' },
  { e: '🎃', n: 'Garcinia Cambogia', g: 'frutas', q: 'Fruta tropical del sur de Asia con forma de calabaza pequeña.', d: 'En el sur de la India su cáscara seca se usa para dar un toque ácido a los guisos.' },
  { e: 'B2', n: 'Vitamina B2', g: 'vitaminas', q: 'También se llama riboflavina.', f: 'Contribuye a proteger las células frente al daño oxidativo.', d: 'Es de un amarillo tan intenso que también se usa como colorante de alimentos.' },
  { e: '🌿', n: 'Ginseng', g: 'plantas', q: 'Combina ginseng Panax y ginseng siberiano (eleuthero).', d: 'Comparten el nombre, pero son plantas distintas de la misma familia.' },
  { e: '🍇', n: 'Semilla de uva', g: 'frutas', q: 'Extracto de la semilla que casi siempre botamos.', d: 'Contiene polifenoles, los mismos compuestos que dan esa sensación áspera al vino tinto.' },
  { e: 'B5', n: 'Vitamina B5', g: 'vitaminas', q: 'También se llama ácido pantoténico.', f: 'Contribuye a que el cuerpo obtenga energía de los alimentos de forma normal.', d: 'Su nombre viene del griego «de todas partes», porque está en casi todos los alimentos.' },
  { e: '🌶️', n: 'Capsicum', g: 'plantas', q: 'El ají picante, como la pimienta de cayena.', d: 'Su picor tiene medida propia: la escala Scoville.' },
  { e: '🥭', n: 'Mango africano', g: 'frutas', q: 'Fruto de un árbol de África central y occidental.', d: 'Allá su semilla se muele para espesar sopas.' },
];
export const datosH2 = [
  ['H₂', 'Hidrógeno', 'Es la molécula más pequeña que existe. La ciencia todavía estudia sus efectos en las personas.'],
  ['Mg', 'Magnesio', '80 mg por tableta. El magnesio contribuye a reducir el cansancio y la fatiga.'],
  ['10', 'Partes por millón', 'Es la concentración de hidrógeno que se alcanza en el vaso.'],
  ['0', 'Sabor', 'No altera el sabor del agua. Cambia la experiencia, no el gusto.'],
];
export const diaKit = [
  { h: 'Mañana', e: '🌅', p: 'Essential H2', img: '/img/essential-h2.webp', t: 'Disuelve 1 tableta en 400 ml de agua y bébela de inmediato.', c: '#f6c98b' },
  { h: 'Desayuno', e: '☀️', p: 'Complex', img: '/img/complex.webp', t: '10 gotas debajo de la lengua. Mantenlas 20 segundos y luego come.', c: '#ffe2a8' },
  { h: 'Almuerzo', e: '🌤️', p: 'Complex', img: '/img/complex.webp', t: 'Otras 10 gotas antes de tu comida principal.', c: '#bfe3f2' },
  { h: 'Cena', e: '🌙', p: 'Complex', img: '/img/complex.webp', t: 'Las últimas 10 gotas del día, antes de cenar.', c: '#a9a7d6' },
];
