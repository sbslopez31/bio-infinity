# Productos Bio Infinity

Sitio estático hecho con Astro. No necesita WordPress ni base de datos.

- Precios, textos de productos, cuentas de pago y WhatsApp: `src/data/tienda.ts`
- Páginas: `src/pages/`
- Publicar junto a WordPress: `dist/` va en `public_html/pagina/` y el contenido de `hosting/bloque.txt` al comienzo de `public_html/.htaccess`. Al borrar ese bloque vuelve la página anterior.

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

## Bio Diet (solo clientes)

El contenido de `/biodiet/` se publica cifrado en `src/data/biodiet.cifrado.json` y se abre con el código de cliente.
El original (`privado/biodiet.json`) y el código (`privado/codigo.txt`) no se suben a GitHub.

- Cambiar el contenido: edita `privado/biodiet.json` y ejecuta `node scripts/cifrar-biodiet.mjs`.
- Cambiar el código: `node scripts/cifrar-biodiet.mjs --nuevo`. El anterior deja de servir en la versión publicada.

Los ingredientes y datos interactivos de los productos están en `src/data/explorador.ts`.
