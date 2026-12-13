# 🎨 Colorfly Studio — Generador de Paletas Interactivo

**Proyecto Integrador M1 | Soy Henry — Full Stack Developer**

Aplicación web interactiva desarrollada con HTML5, CSS3 y JavaScript Vanilla.

Colorfly Studio permite generar paletas de colores aleatorias, consultar sus códigos HEX y HSL, conservar colores favoritos y recuperar el trabajo realizado después de recargar el navegador.

Este proyecto fue desarrollado como parte del primer Proyecto Integrador del bootcamp Full Stack de Soy Henry.

## 🎯 Objetivo del proyecto

El escenario propuesto consiste en desarrollar un MVP para Colorfly Studio, una agencia ficticia de branding que necesita generar combinaciones de colores para sus proyectos creativos.

El objetivo académico es demostrar conocimientos fundamentales de desarrollo frontend, manipulación del DOM, eventos, JavaScript, HTML semántico, CSS, Git, GitHub, deployment y uso responsable de inteligencia artificial.

## 🌐 Demo y repositorio

**Demo pública:** https://ozkr464-beep.github.io/ProyectoM1_OscarGarnica/

**Repositorio:** https://github.com/ozkr464-beep/ProyectoM1_OscarGarnica

**Evidencias:** https://drive.google.com/drive/folders/1IR0ukb9CSj-D9GqMnIXaiRVxiay3NAVx

**Estado:** GitHub Pages publicado el 13/12/2026.
Regresión funcional en producción: 7/7 PASS reportado.

## ✨ Funcionalidades principales

### Generación de paletas

- Generación de paletas de 6, 8 o 9 colores.
- Colores aleatorios calculados mediante valores HSL.
- Conversión y representación en formato HEX.
- Alternancia entre HEX y HSL sin modificar los colores.
- Renderizado dinámico mediante JavaScript.
- Botón principal para generar nuevas combinaciones.
- Mensajes de confirmación después de las acciones.

### Funcionalidades adicionales

**1. Copiar colores HEX**

Permite copiar el código de un color al portapapeles haciendo clic sobre su muestra o utilizando el teclado.

**2. Bloqueo individual**

El usuario puede bloquear uno o varios colores para conservarlos mientras genera nuevas combinaciones.

**3. Almacenamiento local**

Utiliza `localStorage` para guardar la paleta, el formato seleccionado y los estados de bloqueo. Los datos se recuperan al volver a cargar la página.

**4. Animaciones**

Incluye transiciones visuales, efectos hover y aparición suave de las tarjetas, con consideración de las preferencias de movimiento reducido.

**5. Interfaz adaptable**

Utiliza CSS Grid, Flexbox y media queries para organizar los controles y tarjetas en diferentes tamaños de pantalla.

## 🛠️ Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| HTML5 | Estructura semántica |
| CSS3 | Diseño, responsive y animaciones |
| JavaScript Vanilla | Lógica, eventos y manipulación del DOM |
| Web Storage API | Persistencia mediante localStorage |
| Clipboard API | Copia de códigos HEX |
| Git | Control de versiones |
| GitHub | Repositorio y documentación |
| GitHub Pages | Despliegue de la aplicación |
| DevTools | Depuración y pruebas |
| ChatGPT | Asistencia durante el desarrollo |

No se utilizan frameworks ni dependencias externas.

## 📁 Estructura del proyecto

**ProyectoM1_OscarGarnica/**

- `index.html` — Estructura principal.
- `style.css` — Diseño visual y animaciones.
- `script.js` — Generador y funcionalidades.
- `README.md` — Documentación general.
- `docs/`
  - `prompts-ia.md` — Registro del uso de IA.
  - `pruebas.md` — Resultados de pruebas y QA.

Las capturas de evidencia se conservarán en una carpeta de Google Drive.

## 💻 Cómo ejecutar la aplicación

1. Descarga o clona el repositorio.
2. Abre la carpeta en Visual Studio Code.
3. Abre `index.html` en un navegador moderno o mediante Live Server.
4. Selecciona la cantidad de colores deseada.
5. Selecciona HEX o HSL.
6. Presiona **Generar paleta**.
7. Interactúa con las tarjetas para copiar o bloquear colores.

La aplicación no necesita instalar paquetes, configurar una base de datos ni ejecutar un servidor backend.

## 📖 Cómo utilizar Colorfly Studio

### Generar una paleta

Selecciona 6, 8 o 9 colores y presiona el botón «Generar paleta».

### Cambiar de formato

Utiliza el selector HEX/HSL. La representación cambia sin generar nuevos colores.

### Copiar un color

Haz clic sobre la muestra de un color para copiar su código HEX.

### Bloquear colores

Selecciona «Bloquear» en una tarjeta. Al generar otra paleta, ese color permanecerá sin modificaciones.

### Recuperar una paleta

La aplicación guarda automáticamente el estado en `localStorage`. Al recargar el navegador, intenta recuperar los colores y los bloqueos anteriores.

Los datos almacenados pertenecen al navegador y origen utilizados; no se sincronizan entre dispositivos.

## 🧠 Arquitectura y decisiones técnicas

### Separación de responsabilidades

HTML organiza la estructura, CSS administra los estilos visuales y JavaScript controla la lógica y las interacciones.

### Estado de la aplicación

La variable `paletaActual` contiene un array de objetos que representan los colores generados.

Cada objeto incluye:

- `hsl`: representación del color en HSL.
- `hex`: representación del mismo color en HEX.
- `bloqueado`: estado de conservación del color.

### Generación y representación

La lógica de generación está separada de la función encargada de construir las tarjetas HTML.

Esto permite cambiar entre HEX y HSL sin modificar los colores almacenados.

### Manipulación del DOM

Las tarjetas se crean dinámicamente mediante métodos como `createElement()` y `replaceChildren()`.

JavaScript asigna el color generado a cada muestra mediante `style.backgroundColor`. Los estilos generales permanecen organizados en la hoja CSS externa.

### Persistencia

Los datos de la aplicación se convierten a JSON mediante `JSON.stringify()` y se recuperan con `JSON.parse()`.

Se incluyen validaciones y manejo de errores para evitar que datos inválidos interrumpan el funcionamiento principal.

### Accesibilidad

La aplicación incorpora etiquetas asociadas a controles, indicadores de foco visible, botones accesibles, mensajes de estado y consideración de movimiento reducido.

La auditoría instrumental de contraste y las pruebas con tecnologías de asistencia forman parte de las verificaciones finales pendientes.

## 🧪 Pruebas y calidad

Durante el desarrollo se realizaron comprobaciones funcionales sobre:

- Generación de 6, 8 y 9 colores.
- Alternancia HEX/HSL.
- Creación dinámica de tarjetas.
- Copia de códigos HEX.
- Bloqueo individual de colores.
- Persistencia mediante localStorage.
- Navegación con teclado.
- Comportamiento responsive.
- Animaciones CSS.

Se reportaron **39/39 comprobaciones satisfactorias** en los checklists numerados de las fases P3, P4, P5.1, P5.2 y P5.3.

Estas pruebas corresponden al entorno local y no sustituyen la validación final en producción.

La información detallada se encuentra en [docs/pruebas.md](docs/pruebas.md).

## 🚀 Deployment con GitHub Pages

Procedimiento previsto para publicar el proyecto:

1. Crear un repositorio público en GitHub.
2. Subir el código mediante Git.
3. Abrir **Settings → Pages**.
4. Seleccionar **Deploy from a branch**.
5. Elegir la rama `main` y la carpeta `/ (root)`.
6. Guardar la configuración.
7. Abrir la URL pública generada.
8. Verificar que HTML, CSS, JavaScript y las funcionalidades se ejecuten correctamente.

El despliegue se documentará como completado únicamente después de verificar la URL pública.

## 🤖 Uso de inteligencia artificial

ChatGPT se utilizó como herramienta de apoyo para analizar requisitos, explicar conceptos, proponer implementaciones, identificar errores y mejorar el código.

Las respuestas se revisaron mediante pruebas en Visual Studio Code y el navegador.

El proceso de uso de IA, los mensajes relevantes y las correcciones realizadas están documentados en [docs/prompts-ia.md](docs/prompts-ia.md).

## 📈 Mejoras futuras

Posibles ampliaciones después de la entrega académica:

- Historial de paletas guardadas.
- Exportación de paletas a archivos.
- Generación de combinaciones armónicas.
- Compartir paletas mediante enlaces.
- Mejoras adicionales de accesibilidad.

Estas características no forman parte de las funcionalidades actualmente certificadas.

## 👨‍💻 Autor

**Oscar Garnica**

Full Stack Developer en formación — Soy Henry.

GitHub: [@ozkr464-beep](https://github.com/ozkr464-beep)

---

**Proyecto Integrador — Módulo 1 | Soy Henry**

*Colorfly Studio — Generador de Paletas Interactivo*