// Preguntas frecuentes. Alimentan la página /preguntas-frecuentes/, las fichas de producto y los datos para Google.
// Cada respuesta sale de las políticas, las fichas y las etiquetas. Se puede usar HTML sencillo.
import { ahorroKit, contraEntrega, pesos } from './tienda';

export type Pregunta = { id: string; q: string; r: string };
export type Tema = { id: string; t: string; i: string; d: string; p: Pregunta[] };

export const temas: Tema[] = [
  { id: 'productos', t: 'Productos', i: '🌿', d: 'Qué son y qué contienen', p: [
    { id: 'que-es-complex', q: '¿Qué es Complex Bio Infinity?', r: 'Es un <a href="/producto/complex/">suplemento dietario en gotas sublinguales</a> con vitaminas del complejo B (B2, B5, B6 y B12) y extractos botánicos como guaraná, té verde, raíz de maca y Garcinia Cambogia. Viene en un frasco de 60 ml con gotero.' },
    { id: 'que-es-h2', q: '¿Qué es Essential H2?', r: 'Es un frasco con 30 <a href="/producto/h2/">tabletas efervescentes de hidrógeno molecular</a>. Al disolver una en agua obtienes agua hidrogenada, sin sabor, con una concentración de 10 PPM. Cada tableta aporta 80 mg de magnesio.' },
    { id: 'agua-hidrogenada', q: '¿Qué es el agua hidrogenada?', r: 'Es agua con hidrógeno molecular (H₂) disuelto. Con Essential H2 la preparas en tu casa: disuelves una <a href="/producto/h2/">tableta de hidrógeno molecular</a> en un vaso de agua. No es lo mismo que el agua oxigenada (peróxido de hidrógeno), que es un desinfectante y no se toma.' },
    { id: 'sublingual', q: '¿Qué significa que las gotas sean sublinguales?', r: 'Que se ponen debajo de la lengua y se mantienen ahí unos segundos antes de tragar. Así se toman las <a href="/producto/complex/">gotas Complex</a>: sin agua y sin pastillas.' },
    { id: 'metilcobalamina', q: '¿Qué es la metilcobalamina?', r: 'Es una de las formas de la vitamina B12, y la que contiene Complex Bio Infinity junto con las vitaminas B2, B5 y B6.' },
    { id: 'diferencia', q: '¿Cuál es la diferencia entre Complex y Essential H2?', r: 'Complex son gotas con vitaminas del complejo B y extractos de plantas, que se toman debajo de la lengua. Essential H2 son tabletas que se disuelven en agua y liberan hidrógeno molecular. Puedes <a href="/productos/">compararlos en la tabla de productos</a>.' },
    { id: 'kit', q: '¿Qué trae el Kit Bio Infinity?', r: `Trae un Complex Bio Infinity de 60 ml y un Essential H2 de 30 tabletas. Al llevar <a href="/producto/kit-bio-infinity/">el kit</a> ahorras ${pesos(ahorroKit)} frente a comprarlos por separado.` },
    { id: 'medicamento', q: '¿Son medicamentos?', r: 'No. Son suplementos dietarios: no son medicamentos y no suplen una alimentación equilibrada.' },
    { id: 'origen', q: '¿Dónde se fabrican?', r: 'Se elaboran en Estados Unidos, en instalaciones registradas ante la FDA y con certificación GMP de buenas prácticas de manufactura.' },
    { id: 'libre', q: '¿Complex contiene hormonas, gluten o alcohol?', r: 'No. Complex Bio Infinity es una fórmula libre de hormonas, sin gluten y sin alcohol. Tampoco lleva colorantes ni conservantes.' },
  ] },
  { id: 'uso', t: 'Modo de uso', i: '💧', d: 'Cómo y cuándo tomarlos', p: [
    { id: 'tomar-complex', q: '¿Cómo se toman las gotas Complex?', r: 'Agita el frasco y pon 10 gotas debajo de la lengua, tres veces al día, antes de cada comida principal. Mantenlas ahí 20 segundos antes de tragar.' },
    { id: 'tomar-h2', q: '¿Cómo se toma Essential H2?', r: 'Disuelve una tableta en un vaso de agua de 350 a 450 ml, espera cerca de un minuto a que se deshaga por completo y bébela de inmediato, antes de que el hidrógeno se disipe.' },
    { id: 'duracion-h2', q: '¿Cuánto dura un frasco de Essential H2?', r: 'Trae 30 tabletas. Si tomas una al día, te dura 30 días.' },
    { id: 'juntos', q: '¿Cómo uso los dos productos en el mismo día?', r: 'Toma la tableta de Essential H2 en la mañana y las gotas Complex antes del desayuno, el almuerzo y la cena. En la página del kit puedes ver <a href="/producto/kit-bio-infinity/#explorar">el recorrido del día paso a paso</a>.' },
    { id: 'cafeina', q: '¿Complex tiene cafeína?', r: 'Sí, de origen natural, porque contiene guaraná y té verde. Si eres sensible a la cafeína, consulta primero con tu médico.' },
    { id: 'quien-no', q: '¿Quién no debería consumirlos?', r: 'No se deben consumir durante el embarazo ni la lactancia, y deben mantenerse fuera del alcance de los niños. Si tomas medicamentos o tienes alguna condición médica, consulta antes con tu médico. Si tienes diabetes, ten en cuenta que Essential H2 contiene dextrosa, un tipo de azúcar.' },
  ] },
  { id: 'pagos', t: 'Compra y pagos', i: '💳', d: 'Cómo pedir y pagar', p: [
    { id: 'comprar', q: '¿Cómo hago mi pedido?', r: 'Añade los productos al carrito, completa tus datos de envío y envía el pedido por WhatsApp. Luego haces la transferencia y nos mandas el soporte por el mismo chat. En Bogotá también puedes pedir pago contra entrega*, con coordinación previa.' },
    { id: 'medios', q: '¿Qué medios de pago reciben?', r: 'Recibimos transferencias por Bancolombia, Nequi, DaviPlata y Bre-B. Al finalizar la compra puedes copiar el número de cada cuenta con un toque. En Bogotá también manejamos pago contra entrega*, sujeto a condiciones.' },
    { id: 'tarjeta', q: '¿Puedo pagar con tarjeta?', r: 'Por ahora no. Recibimos transferencias por Bancolombia, Nequi, DaviPlata y Bre-B.' },
    { id: 'contraentrega', q: '¿Puedo pagar contra entrega?', r: `Sí, únicamente en Bogotá* y lo coordinamos contigo antes de enviar. Elige esa opción al finalizar tu compra y te confirmamos por WhatsApp si llegamos a tu dirección. <br /><small>*${contraEntrega}</small>` },
    { id: 'datos', q: '¿Qué pasa con mis datos?', r: 'Con tu autorización, guardamos tu nombre, celular, dirección y pedido en nuestro sistema de pedidos. También viajan en tu mensaje de WhatsApp. Los usamos para despachar tu pedido y atenderte. Conoce más en <a href="/politicas/#privacidad">privacidad</a>.' },
  ] },
  { id: 'envios', t: 'Envíos', i: '🚚', d: 'Costos, tiempos y guía', p: [
    { id: 'costo-envio', q: '¿Cuánto cuesta el envío?', r: 'El envío es gratis a toda Colombia.' },
    { id: 'demora', q: '¿Cuánto se demora?', r: 'El despacho se hace entre 2 y 3 días hábiles después de la compra. El tiempo de entrega depende de la transportadora y de tu ciudad.' },
    { id: 'guia', q: '¿Cómo rastreo mi pedido?', r: 'Te enviamos tu número de pedido y de guía para que lo rastrees con la transportadora. Si no lo tienes a la mano, escríbenos por WhatsApp.' },
  ] },
  { id: 'cambios', t: 'Devoluciones', i: '🔄', d: 'Cambios y reembolsos', p: [
    { id: 'devolver', q: '¿Puedo devolver un producto?', r: 'Sí, puedes solicitarlo. Nos devuelves el producto en el estado en que se encuentre, revisamos el caso y te damos respuesta. Lee la <a href="/politicas/">política completa</a>.' },
    { id: 'reembolso', q: '¿Cuánto tarda un reembolso?', r: 'Si el caso se aprueba, el dinero se devuelve en un plazo máximo de 15 días hábiles.' },
    { id: 'novedad', q: '¿Qué hago si hubo un problema con la entrega?', r: 'Escríbenos por WhatsApp con tu número de pedido y cuéntanos qué pasó. Revisamos la novedad con la transportadora.' },
  ] },
  { id: 'biodiet', t: 'Bio Diet', i: '🥗', d: 'El extra para clientes', p: [
    { id: 'que-es-biodiet', q: '¿Qué es Bio Diet?', r: 'Es una <a href="/biodiet/">guía interactiva de alimentación y entrenamiento en casa</a>. Es un extra exclusivo e incluido para los clientes de Bio Infinity.' },
    { id: 'codigo', q: '¿Cómo consigo mi código de Bio Diet?', r: 'Escríbenos por WhatsApp con tu número de pedido y te enviamos el código. También puedes pedirlo así si lo olvidaste.' },
  ] },
];

const todas = temas.flatMap((t) => t.p);
/** Las que se repiten en las fichas de producto. */
export const preguntasCompra = ['costo-envio', 'demora', 'medios', 'contraentrega', 'devolver'].map((id) => todas.find((p) => p.id === id)!);
export const textoPlano = (h: string) => h.replace(/<[^>]+>/g, '');
