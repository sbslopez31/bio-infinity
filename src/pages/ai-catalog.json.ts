// Índice para asistentes de IA (ARD, https://agenticresourcediscovery.org/spec/). Lleva al resumen de la tienda (llms.txt).
import { negocio, productos } from '../data/tienda';
export const GET = ({ site }: { site: URL }) => new Response(JSON.stringify({
  specVersion: '1.0',
  host: { displayName: negocio.nombre },
  entries: [{
    identifier: `urn:air:${site.hostname}:tienda`,
    type: 'text/plain',
    displayName: `Tienda ${negocio.nombre}`,
    description: `Productos, precios en pesos colombianos, envíos, pagos y contacto de ${negocio.nombre}, tienda colombiana de suplementos dietarios.`,
    url: new URL('/llms.txt', site).href,
    representativeQueries: [
      ...productos.slice(0, 2).map((p) => `¿Cuánto cuesta ${p.corto} en Colombia?`),
      `¿Cómo comprar en ${negocio.nombre}?`,
      `¿Qué medios de pago y envíos tiene ${negocio.nombre}?`,
    ],
  }],
}, null, 2) + '\n', { headers: { 'content-type': 'application/json; charset=utf-8' } });
