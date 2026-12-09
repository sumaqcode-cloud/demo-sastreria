# Plantilla 11 — Sastrería / Trajes a medida

Sitio de una página para sastrerías, modistas y atelier de ropa formal y de ceremonia.
Diseño sobrio en borgoña, dorado y crema, con tipografía serif de inspiración clásica.
Todo el contenido editable vive en un solo archivo y la conversión se resuelve por WhatsApp:
no requiere backend, base de datos ni build.

## Características

- **Diseño de alta costura:** paleta borgoña (#5c1b24), dorado (#c9a227) y crema (#faf6ef), con Cinzel y Montserrat.
- **100 % configurable:** textos, precios, horarios, redes y productos se editan en `config/site-config.js`.
- **Colección filtrable:** categorías y prendas se generan desde la configuración, con filtros por categoría y botón de consulta por prenda.
- **Promociones y packs:** sección de ofertas de temporada generada desde `promotions`.
- **Proceso de trabajo:** los cuatro pasos del servicio (medición, tejido, confección, prueba) salen de `process`.
- **Prueba social:** testimonios con valoración, estadísticas del taller y preguntas frecuentes desplegables.
- **Formulario sin servidor:** valida los campos y abre WhatsApp con la solicitud ya redactada; no se envía ni guarda nada.
- **Mapa y datos de contacto:** mapa embebido de Google Maps, horarios, dirección, teléfono y correo.
- **SEO listo:** metadatos Open Graph, `canonical` y datos estructurados JSON-LD de `ClothingStore`.
- **Accesibilidad:** navegación por teclado, enlace «saltar al contenido», menú móvil con `aria-expanded`, foco visible y contraste verificado (Lighthouse 100 en Accesibilidad, Buenas prácticas y SEO).

## Estructura

```
index.html                  Estructura y contenido base
config/site-config.js       Todos los datos editables del negocio
css/style.css               Sistema de diseño y componentes
css/responsive.css          Adaptación a tablet y móvil
js/main.js                  Configuración, menú, animaciones, WhatsApp
js/catalog.js               Categorías, colección, promociones, testimonios y FAQ
js/contact.js               Validación del formulario y mensaje de WhatsApp
assets/images/              Fotografías (ver CREDITS.md)
assets/logo/favicon.svg     Isotipo de la marca
```

## Cómo personalizar

1. Abre `config/site-config.js` y cambia los datos del negocio: nombre, teléfono, WhatsApp, dirección, horarios y redes.
2. Ajusta `categories`, `products`, `promotions`, `process`, `testimonials` y `faqs`. Los importes se escriben como números (`1290`) y se muestran como `S/ 1,290`.
3. Reemplaza las fotografías de `assets/images/` manteniendo los nombres de archivo, o actualiza las rutas en la configuración.
4. Actualiza los datos estructurados JSON-LD del `<head>` de `index.html` (dirección, coordenadas, redes) para que coincidan con el negocio real.

## Notas

- El número de WhatsApp se escribe sin `+` ni espacios: `51945625991`.
- Las imágenes son de Pexels (licencia libre, sin atribución obligatoria). Ver `assets/images/CREDITS.md`.
- El negocio, los testimonios y los precios son de demostración: reemplázalos antes de publicar.

---

Diseñado por **Sumaq Code Studio**
