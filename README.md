# AURÉA Joyería

Demo comercial de una boutique de joyería en español de Chile. Incluye 24 fichas ilustrativas, búsqueda, filtros, selección de variantes, favoritos y bolsa persistentes. El pedido se prepara localmente y se puede copiar. Al configurar un número, la bolsa abre WhatsApp con un mensaje editable.

## Desarrollo

Requiere Node.js 22.12 o superior.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

React y TypeScript mantienen sincronizados el catálogo, las variantes, los favoritos y la bolsa. Vite genera un sitio estático con CSS propio y rutas relativas. Las secciones públicas usan anclas y las fichas se abren en diálogos nativos.

## Personalización

| Archivo | Contenido |
| --- | --- |
| `src/config.ts` | Nombre, descriptor, barra informativa, contacto, WhatsApp, Instagram y condiciones comerciales. |
| `src/products.ts` | Identificadores de producto, precios enteros en CLP, materiales, medidas, imágenes y stock por variante. Mantén estables los identificadores para preservar selecciones guardadas. |
| `src/styles.css` | Variables de color, tipografía, espaciado y composición responsive. |
| `src/shop.ts` | Persistencia, líneas por variante y formato del pedido. Un futuro checkout puede consumir las líneas de pedido y validar precio y stock en un servidor. |
| `public/fotos/` | Imágenes WebP locales. |
| `public/licencias/` | Licencias de tipos y procedencia de imágenes. |

Para habilitar WhatsApp, ingresa el número público con código de país en `brand.whatsapp`, por ejemplo con el formato `+56` seguido del número autorizado. Completa Instagram y correo solo cuando tengas los valores reales. Las políticas, el despacho y las fotos y características de productos requieren los datos del comercio antes de abrir pedidos reales.

## GitHub Pages

1. En el repositorio de destino, abre **Settings → Pages → Build and deployment → Source → GitHub Actions**.
2. Incorpora el proyecto a `main`, incluyendo el archivo de bloqueo, los archivos ocultos de GitHub Actions y los recursos locales.
3. El flujo instala con `npm ci`, pasa la URL de Pages a la compilación y publica `dist/`. También se puede ejecutar manualmente desde **Actions → Publicar en GitHub Pages**.
4. Para migrar, copia el árbol completo al repositorio nuevo y activa Pages allí. La ruta relativa permite reutilizar el sitio en la raíz o en una subruta. Reconstruye con la URL nueva para actualizar los datos Open Graph y el enlace canónico.

Puedes simular una subruta con un servidor estático:

```sh
PAGES_URL=https://ejemplo.github.io/Joye/ npm run build
mkdir -p /tmp/aurea-pages/Joye
cp -a dist/. /tmp/aurea-pages/Joye/
python3 -m http.server 4174 --directory /tmp/aurea-pages
```

En ese servidor la demo se abre en `http://localhost:4174/Joye/`.

## Referencias de implementación

| Proyecto | Estructura, comportamiento y aplicación en AURÉA |
| --- | --- |
| [Myr](https://github.com/AnymuzzOps/Myr) | Landing estática con navegación por anclas, encabezado sensible al scroll y reglas responsive. AURÉA aplica la jerarquía de secciones con un encabezado estable y un salto al contenido. |
| [MyR2](https://github.com/AnymuzzOps/MyR2) | HTML/CSS/JS con páginas relativas, menú que cierra con Escape o al seleccionar un enlace, carruseles y publicación Pages/Jekyll. AURÉA traslada esos patrones a navegación por anclas y un carrusel nativo con desplazamiento táctil. |
| [BCM](https://github.com/AnymuzzOps/BCM) | Portafolio estático con CSS adaptativo por dispositivo, paneles por gestos, almacenamiento local y reducción de movimiento. AURÉA usa controles táctiles y diálogos que conservan el layout. |
| [Bazar](https://github.com/AnymuzzOps/Bazar) | Tienda estática modular con CLP, ficha en diálogo, bolsa, favoritos y resumen copiable. AURÉA aplica esos patrones a un catálogo de joyas y conserva cada variante como una línea distinta. |
| [Diagonal](https://github.com/AnymuzzOps/Diagonal) | Catálogo en React/Vite con panel de compra, ajuste de cantidades, pedido por WhatsApp y workflow de Pages. AURÉA emplea una compilación equivalente con recursos relativos y metadatos dependientes del sitio de destino. |

Los repositorios se consultaron en modo lectura. Las fotografías, la tipografía de marca, la composición editorial y el código de la boutique se prepararon para AURÉA.

## Validación de la demo

- Compilación de producción con instalación limpia. Recursos y navegación verificados en la raíz y en la subruta local `/Joye/`.
- Playwright con Chromium a 320, 375, 390, 430, 768, 1024, 1440 y 1920 px. Se comprobó el ancho del documento, el cierre del menú por Escape, clic exterior y selección, la estabilidad de la portada, la interacción táctil del carrusel y los filtros móviles.
- Flujo comercial comprobado con búsqueda sin acentos, combinación de filtros, orden por precio, galería ampliada, selección de talla y acabado, stock por variante, persistencia, eliminación, totales y copia del pedido. No se enviaron pedidos.
- Axe no encontró infracciones en las vistas iniciales de escritorio y móvil. WebKit quedó pendiente porque el entorno bloqueó la descarga. La prueba de subruta se ejecutó en un servidor local. El workflow queda listo para ejecutar en GitHub Pages.

| Lighthouse 13.8.0 | Rendimiento | Accesibilidad | Buenas prácticas | SEO |
| --- | ---: | ---: | ---: | ---: |
| Escritorio | 100 | 100 | 100 | 100 |
| Móvil | 99 | 100 | 100 | 100 |

Capturas completas del sitio compilado: [escritorio, 1440 px](docs/aurea-escritorio.jpg) y [móvil, 390 px](docs/aurea-movil.jpg).
