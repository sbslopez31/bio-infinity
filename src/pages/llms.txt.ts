// Resumen de la tienda para asistentes de IA (https://llmstxt.org). Usa los mismos datos de la página.
import { contraEntrega, negocio, pesos, productos } from '../data/tienda';
const u = (r: string, base: URL) => new URL(r, base).href;
export const GET = ({ site }: { site: URL }) => new Response(`# ${negocio.nombre}

> Tienda colombiana de suplementos dietarios elaborados en Estados Unidos: ${productos.map((p) => p.corto).join(', ')}. Envío gratis a toda Colombia.

Los productos son suplementos dietarios. No son medicamentos y no suplen una alimentación equilibrada. No consumir en estado de embarazo y lactancia. Mantener fuera del alcance de los niños.

- Precios en pesos colombianos (COP), con envío incluido.
- El despacho se hace entre 1 y 4 días hábiles después de la compra.
- Medios de pago: Bancolombia, DaviPlata, Nequi y Bre-B. Pago contra entrega en Bogotá. ${contraEntrega}
- El pedido se hace en la página y se coordina por WhatsApp.

## Productos

${productos.map((p) => `- [${p.nombre}](${u(`/producto/${p.slug}/`, site)}): ${pesos(p.precio)} COP. ${p.resumen}`).join('\n')}
- [Comparar productos](${u('/productos/', site)}): catálogo y tabla para elegir.

## Información

- [Preguntas frecuentes](${u('/preguntas-frecuentes/', site)}): uso, ingredientes, pagos y envíos.
- [Políticas](${u('/politicas/', site)}): envíos, devoluciones, reembolsos y privacidad.
- [Nosotros](${u('/nosotros/', site)}): quiénes somos.
- [Contacto](${u('/contacto/', site)}): WhatsApp ${negocio.telefono}, ${negocio.email}, ${negocio.ciudad}.

## Optional

- [Bio Diet](${u('/biodiet/', site)}): guía para clientes; se abre con el código que reciben con su compra.
- [Instagram](${negocio.instagram})
- [Facebook](${negocio.facebook})
`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
