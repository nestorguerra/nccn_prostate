# OncoPróstata · Demo clínica

Prototipo de demostración con interfaz translúcida (estilo Apple) para mostrar el flujo de **seguimiento, estratificación y tratamiento** de cáncer de próstata en móvil. Pensado para presentar en evento, no para uso asistencial.

---

## ⚠️ Aviso importante

- **Prototipo de demostración.** No es una herramienta de uso clínico.
- **Contenido ilustrativo**, basado en conocimiento oncológico general (estratificación clásica tipo D'Amico, criterio de recurrencia tipo Phoenix). **No reproduce ninguna guía propietaria y no es contenido de NCCN.**
- **No sustituye** el juicio clínico ni una guía validada.
- **Pacientes ficticios.** La aplicación no almacena ni transmite datos.
- Para un uso real haría falta contenido clínico validado y licenciado, revisión médico-legal y valoración del posible encaje como producto sanitario (MDR).

> La URL de GitHub Pages es pública: cualquiera con el enlace puede abrirla. Si quieres limitar el acceso al evento, puede añadirse una pantalla de acceso sencilla.

---

## Demo en vivo

Una vez publicada, estará en:

```
https://TU-USUARIO.github.io/onco-prostata/
```

---

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (p. ej. `onco-prostata`).
2. Sube **el contenido de esta carpeta** a la raíz del repositorio (que `index.html` quede en la raíz, no dentro de otra subcarpeta).
3. En el repositorio: **Settings → Pages**.
4. En *Build and deployment* → *Source*, elige **Deploy from a branch**.
5. Branch: **main** y carpeta **/ (root)**. Guarda.
6. Espera ~1 minuto y abre la URL que aparece arriba.

No hace falta ningún paso de compilación: son archivos estáticos.

---

## Usar como app en el móvil (recomendado para el evento)

Abre la URL en el móvil y añádela a la pantalla de inicio para que se vea a pantalla completa, sin barra del navegador:

- **iPhone (Safari):** Compartir → *Añadir a pantalla de inicio*.
- **Android (Chrome):** menú ⋮ → *Añadir a pantalla de inicio* / *Instalar app*.

## Funciona sin conexión

Incluye un *service worker* que guarda la app en el dispositivo tras la primera carga. Una vez abierta con conexión, seguirá funcionando aunque el wifi del evento falle.

**Al actualizar:** sube los cambios y sube la versión de la caché en `sw.js` (`oncoprostata-v1` → `oncoprostata-v2`…) para forzar la actualización en los dispositivos que ya la tengan guardada.

---

## Estructura

```
onco-prostata/
├── index.html                 Página principal
├── manifest.webmanifest       Configuración PWA (instalable)
├── sw.js                      Service worker (offline)
├── .nojekyll                  Desactiva el procesado Jekyll de Pages
├── assets/
│   ├── styles.css             Estilos (interfaz glass, responsive)
│   ├── app.js                 Lógica: pacientes, riesgo, gráfico PSA, navegación
│   ├── icon.svg               Icono / favicon
│   ├── icon-180.png           Apple touch icon
│   ├── icon-192.png           Icono PWA
│   ├── icon-512.png           Icono PWA
│   └── icon-maskable-512.png  Icono PWA (maskable)
└── README.md
```

Todas las rutas son relativas, así que el repositorio puede llamarse como quieras y funcionará bajo `usuario.github.io/EL-NOMBRE-QUE-SEA/`.

---

## Personalización

- **Branding del cliente:** colores y acentos en las variables CSS del inicio de `assets/styles.css` (`--teal`, `--blue`, degradado de fondo). El icono en `assets/icon.svg` (regenera los PNG si lo cambias).
- **Contenido clínico:** datos de pacientes, opciones de tratamiento y lógica de estratificación están al principio de `assets/app.js`. Aquí es donde encaja el contenido validado y licenciado del centro o el cliente.

---

## Licencia

© 2026 NCompany. Todos los derechos reservados. Uso interno y de demostración. Ver `LICENSE`.
