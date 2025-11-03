Micrositio de Campaña — Ignacio Gandolfo 2025

Micrositio desarrollado con Vite + React + JavaScript + CSS, enfocado en velocidad, medición y claridad. Incluye secciones de campaña, CTA, propuestas, agenda, transparencia (con exportación CSV) y animaciones suaves. Ideal como landing de campaña política o institucional.

🚀 Tecnologías utilizadas

Vite 5 (dev server ultra rápido)

React 19 + ReactDOM

CSS nativo con variables (paleta cálida tipo café)

Intersection Observer para animaciones Reveal

Analytics local (UTM + scroll-depth + clics + outbound links)

CSV utils para exportación de datos

Backend opcional con Node + Express (solo si se desea almacenar eventos)

✅ Características principales
1. Paleta cálida tipo café

Variables CSS para modo oscuro claro-suave, con toques cálidos.

2. Secciones incluidas

Hero (presentación)

Propuestas

Transparencia (ingresos/gastos) + export CSV

Endorsements (apoyos)

Events (agenda)

CTA (WhatsApp, Email, Donar, FAQ)

FAQ

Footer

3. Medición integrada (local)

Sin usar Google Analytics real. Funciones incluidas: ✅ Pageview al cargar
✅ UTM tracking
✅ Scroll depth (25%, 50%, 75%, 100%)
✅ Clics en CTAs
✅ Clics de enlaces externos ✅ Registro en localStorage y export CSV

4. Backend opcional (solo si se quiere)

Un pequeño servidor Express que recibe eventos vía sendBeacon. No es obligatorio.

▶️ Cómo instalar y correr

1. Clonar el repo
git clone https://github.com/usuario/micrositio-campan-a.git
cd micrositio-campan-a

2. Instalar dependencias
npm install

3. Ejecutar en modo desarrollo
npm run dev

4. Compilar para producción
npm run build
npm run preview

📊 Sección de Transparencia (editable)

Incluye:

Tabla de ingresos y gastos (datos demo)

Botón Agregar movimiento

Botón Reset demo

Botón Exportar CSV

No requiere backend.

📦 Backend opcional de Analytics

Si querés guardar eventos reales:

1) Crear carpeta backend/ y agregar los dos archivos:

package.json

server.js

2) Instalar y correr
cd backend
npm install
npm start

3) Activar endpoint en index.html

Descomentar:
window.__ANALYTICS_ENDPOINT = 'http://localhost:8787/events';

🧩 Personalización
Modificar datos del CTA

src/components/CTA.jsx

WhatsApp demo: 5491100000000

Email demo

Link MP demo: https://mpago.la/PRUEBA-XXXX

Activar GA4 o Meta Pixel

En index.html hay bloques listos para descomentar y reemplazar solo si querés usar IDs reales.

Cambiar imagen del hero

Hero.jsx → reemplazar URL de Unsplash.

Cambiar colores

en global.css → modificar variables de :root.

📈 Eventos de medición

Los eventos se registran con:
trackEvent({ category, action, label, value })

Guardado en:

localStorage (campaign_events_v1)

consola (modo debug)

CSV exportable

✅ Proyecto pensado para:

campañas políticas

ONGs

líderes comunitarios

instituciones locales

proyectos estudiantiles

presentaciones públicas y portfolios interactivos

📄 Licencia

MIT — libre para copiar, modificar y usar.

🙌 Autor

Ignacio Gandolfo (demo)



