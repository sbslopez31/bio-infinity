# Productos Bio Infinity

Sitio estático hecho con Astro. No necesita WordPress ni base de datos.

- Precios, textos de productos, cuentas de pago y WhatsApp: `src/data/tienda.ts`
- Páginas: `src/pages/`
- Redirecciones de las direcciones antiguas: `public/.htaccess`

```bash
npm install
npm run dev      # ver en local
npm run build    # genera dist/, que es lo que se sube al hosting
```

Los pedidos se envían por WhatsApp; el sitio no guarda datos de clientes.
Los PDF de Bio Diet son solo para clientes y no deben ponerse en `public/`.

## Vista previa

Cada cambio en `main` se publica en https://sbslopez31.github.io/bio-infinity/ (no se indexa en Google).
`scripts/vista-previa.mjs` ajusta las direcciones para GitHub Pages; no se usa para el hosting definitivo.
