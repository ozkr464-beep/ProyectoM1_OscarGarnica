# 🧪 QA — Proyecto Integrador M1

## Colorfly Studio — Generador de Paletas Interactivo

**Estudiante:** Oscar Garnica  
**Bootcamp:** Soy Henry — Full Stack Developer  
**Proyecto:** Proyecto Integrador del Módulo 1  
**Fecha:** 13/12/2026  
**Entorno de pruebas:** Visual Studio Code, Live Server y Chrome/Brave DevTools  
**Tecnologías:** HTML5, CSS3 y JavaScript Vanilla

---

# 1. Objetivo de las pruebas

Este documento registra las verificaciones funcionales, visuales y de accesibilidad realizadas durante el desarrollo de Colorfly Studio.

El propósito es comprobar que la aplicación cumple con los requisitos establecidos en la consigna oficial del Proyecto Integrador M1 de Soy Henry.

También se documentan las funcionalidades adicionales, los problemas identificados, las correcciones implementadas y los resultados observados.

Los resultados marcados como satisfactorios corresponden a las pruebas realizadas y reportadas durante el desarrollo. No sustituyen las auditorías instrumentales ni las pruebas pendientes en producción.

---

# 2. Entorno utilizado

| Herramienta | Uso |
|---|---|
| Visual Studio Code | Desarrollo y edición del código |
| Live Server | Ejecución local de la aplicación |
| Chrome/Brave DevTools | Depuración e inspección del DOM |
| Console | Verificación de JavaScript |
| Elements | Inspección del HTML y CSS |
| Device Toolbar | Simulación de pantallas móviles |
| Application | Verificación de almacenamiento local |
| Git | Control de versiones |

**Dirección local utilizada:**

`http://127.0.0.1:5500/ProyectoM1_OscarGarnica/index.html`

---

# 3. P1 — Estructura HTML y diseño CSS

**Estado:** PASS visual.

## Objetivo

Construir una interfaz organizada utilizando HTML5 semántico y una hoja de estilos CSS independiente.

## Verificaciones

- [x] La página carga mediante Live Server.
- [x] Se visualiza el encabezado de Colorfly Studio.
- [x] Existe un título principal.
- [x] Los controles están agrupados correctamente.
- [x] El selector permite elegir 6, 8 o 9 colores.
- [x] Existe un selector de formato HEX/HSL.
- [x] Aparece el botón «Generar paleta».
- [x] Existe un contenedor para las tarjetas dinámicas.
- [x] El CSS se carga correctamente.
- [x] El diseño oscuro se visualiza en escritorio.

## Resultado

La interfaz inicial se construyó correctamente.

Se utilizó HTML semántico y se separaron los estilos en `style.css`.

El diseño incorporó controles visualmente consistentes, fondo oscuro, acentos cian y violeta, y una estructura adaptable.

---

# 4. P2 — Generación de colores HSL

**Estado:** PASS funcional.

## Objetivo

Generar valores HSL aleatorios utilizando funciones, números aleatorios, ciclos y arrays.

## Verificaciones

- [x] La función genera colores HSL.
- [x] Se genera un array de 6 elementos.
- [x] Se genera un array de 8 elementos.
- [x] Se genera un array de 9 elementos.
- [x] Los resultados aparecen en Console.
- [x] No se observaron errores de JavaScript en la prueba.

## Resultado

Las primeras pruebas mostraron los siguientes resultados:

```text
Paleta de 6: Array(6)
Paleta de 8: Array(8)
Paleta de 9: Array(9)
```

Se confirmó la utilización de un ciclo `for` y del método `push()` para almacenar cada color generado.

## Conceptos aplicados

- `Math.random()`
- `Math.floor()`
- Funciones
- Arrays
- Ciclo `for`
- `push()`

---

# 5. P3 — Generador dinámico de paletas

**Estado:** PASS — 7/7 pruebas reportadas.

## Objetivo

Conectar la generación de colores con los controles del DOM y crear dinámicamente las tarjetas.

## Pruebas funcionales

- [x] Al abrir la página aparecen 6 tarjetas.
- [x] Al seleccionar 8 colores aparecen 8 tarjetas.
- [x] Al seleccionar 9 colores aparecen 9 tarjetas.
- [x] El botón «Generar paleta» cambia los colores.
- [x] El selector HEX/HSL cambia los códigos sin modificar los colores.
- [x] Aparece un mensaje indicando que se generó la paleta.
- [x] DevTools no muestra errores de JavaScript en la prueba reportada.

**Resultado:** 7/7.

## Implementación evaluada

La aplicación utiliza un array llamado `paletaActual` para conservar los colores generados.

La función `generarNuevaPaleta()` obtiene nuevos colores y actualiza el estado.

La función `mostrarPaleta()` crea y presenta los elementos HTML correspondientes.

## Conceptos aplicados

- `document.getElementById()`
- `document.createElement()`
- `appendChild()`
- `replaceChildren()`
- `addEventListener()`
- `forEach()`
- Objetos JavaScript
- Conversión HSL a HEX

## Observaciones

Al cambiar entre HEX y HSL, se modifica la representación visual del código, pero los colores permanecen iguales.

Esta separación evita generar una nueva paleta cuando el usuario únicamente desea consultar otro formato.

---

# 6. P4 — Accesibilidad y experiencia de usuario

**Estado:** 7/7 pruebas funcionales reportadas.

## Objetivo

Comprobar la navegación con teclado, la legibilidad, el comportamiento responsive y los mensajes de confirmación.

## Pruebas funcionales

- [x] Puedo utilizar el selector de cantidad con el teclado.
- [x] Puedo alternar HEX/HSL sin utilizar el mouse.
- [x] El botón responde a Enter y Espacio.
- [x] El foco es claramente visible.
- [x] Los textos y controles fueron considerados legibles en la revisión visual.
- [x] El mensaje de confirmación aparece correctamente.
- [x] La página no presenta desbordamiento horizontal a 360 px, según la prueba realizada.

**Resultado:** 7/7 pruebas funcionales reportadas.

## Evidencia observada

Se verificó visualmente el indicador de foco cian sobre el selector de cantidad.

También se observó la distribución de las tarjetas en dos columnas en el modo móvil de 360 píxeles.

El mensaje de confirmación se muestra debajo de la paleta generada.

## Consideraciones de accesibilidad

La aplicación utiliza:

- Etiquetas `label` asociadas a sus controles.
- Elementos HTML semánticos.
- Indicadores `:focus-visible`.
- Mensajes mediante `role="status"`.
- `aria-live="polite"`.
- Diseño adaptable mediante CSS Grid y media queries.

## Validaciones adicionales pendientes

- [ ] Medir numéricamente el contraste conforme a WCAG AA.
- [ ] Realizar una prueba con lector de pantalla.
- [ ] Revisar formalmente el árbol de accesibilidad.
- [ ] Comprobar de nuevo la accesibilidad en la versión publicada.

La revisión visual reportada no sustituye una auditoría completa de accesibilidad.

---

# 7. P5.1 — Extra Credit: Copiar códigos HEX

**Estado:** PASS — 7/7 pruebas reportadas.

## Objetivo

Permitir que el usuario copie un código HEX al portapapeles mediante un clic o el teclado.

## Pruebas

- [x] Hacer clic sobre una muestra copia su código HEX.
- [x] Pegar con Ctrl + V devuelve el mismo código.
- [x] Aparece un mensaje de confirmación.
- [x] Con HSL seleccionado se sigue copiando HEX.
- [x] Los botones de color se pueden enfocar con Tab.
- [x] Activar una muestra con Enter o Espacio funciona.
- [x] La generación de 6, 8 y 9 colores sigue funcionando.

**Resultado:** 7/7.

## Implementación técnica

Se utilizó la API:

```javascript
navigator.clipboard.writeText(hex);
```

La operación se implementó mediante una función asíncrona con manejo de errores.

También se incorporaron botones accesibles para cada muestra de color.

## Aprendizaje

Se reforzó la manipulación del DOM, la creación dinámica de botones, la gestión de eventos y el uso de `async` y `await`.

---

# 8. P5.2 — Extra Credit: Bloqueo individual de colores

**Estado:** PASS — 9/9 pruebas reportadas.

## Objetivo

Permitir conservar determinados colores mientras se generan otros nuevos.

## Pruebas

- [x] Puedo bloquear un color individual.
- [x] Puedo bloquear varios colores simultáneamente.
- [x] Al generar otra paleta, los bloqueados conservan su HEX.
- [x] Los colores desbloqueados se regeneran.
- [x] Puedo desbloquear un color y volverlo a generar.
- [x] Cambiar HEX/HSL no elimina los bloqueos.
- [x] Cambiar de 6 a 9 colores conserva los bloqueados que siguen dentro de la paleta.
- [x] Copiar HEX continúa funcionando.
- [x] Los bloqueos pueden operarse con teclado.

**Resultado:** 9/9.

## Implementación técnica

Cada objeto de color incorpora la propiedad:

```javascript
bloqueado: false
```

La aplicación comprueba esta propiedad antes de decidir si debe conservar el color anterior o generar uno nuevo.

Los botones de bloqueo utilizan `aria-pressed` para comunicar su estado.

## Comportamiento definido

Los bloqueos se conservan según la posición de cada color.

Si se reduce una paleta de nueve a seis colores, las posiciones eliminadas no se recuperan automáticamente cuando se vuelve a aumentar la cantidad.

Este comportamiento forma parte del diseño implementado.

---

# 9. P5.3 — Extra Credit: Persistencia con localStorage

**Estado:** PASS — 9/9 pruebas reportadas.

## Objetivo

Guardar y recuperar la paleta después de recargar la página, conservando la cantidad de colores, el formato seleccionado y los estados de bloqueo.

## Pruebas

- [x] Genero una paleta de 9 colores.
- [x] Bloqueo al menos 2 colores.
- [x] Selecciono el formato HSL.
- [x] Recargo la página con Ctrl + R.
- [x] Los 9 colores se mantienen idénticos.
- [x] Los dos colores continúan bloqueados.
- [x] El formato HSL se conserva.
- [x] El botón «Generar paleta» sigue respetando los bloqueos.
- [x] No aparecen nuevos errores de la aplicación en la consola durante la prueba reportada.

**Resultado:** 9/9.

## Implementación técnica

Se utilizó la clave:

`colorfly-paleta-v1`

Se implementaron los métodos:

```javascript
localStorage.setItem();
localStorage.getItem();
```

Para transformar los datos se utilizaron:

```javascript
JSON.stringify();
JSON.parse();
```

## Datos almacenados

El objeto contiene:

- `cantidad`: cantidad seleccionada.
- `formato`: HEX o HSL.
- `colores`: array con los colores generados.
- `bloqueado`: estado individual dentro de cada color.

## Errores identificados durante el aprendizaje

Durante la práctica inicial de Console se produjeron errores de escritura al utilizar `localStorage`.

Se identificó un nombre de API incorrecto y posteriormente un problema con las comillas en los argumentos.

Ambos errores se corrigieron.

Las pruebas posteriores permitieron guardar, recuperar y eliminar información correctamente.

Estos errores ocurrieron durante la práctica manual en DevTools y no demostraron un fallo en la lógica principal de la aplicación.

## Consideraciones

`localStorage` conserva información dentro del origen y perfil del navegador correspondiente.

No sincroniza los datos entre dispositivos ni entre el entorno local y GitHub Pages.

---

# 10. P5.4 — Extra Credit: Animaciones sutiles

**Estado:** PASS reportado.

## Objetivo

Mejorar visualmente la presentación de las tarjetas mediante animaciones suaves y efectos de interacción.

## Funcionalidades verificadas por el desarrollador

- [x] Aparición gradual de las tarjetas.
- [x] Respuesta visual al pasar el mouse.
- [x] Elevación suave de la tarjeta.
- [x] Borde resaltado.
- [x] Sombra de profundidad.
- [x] Regreso a la posición original.
- [x] Funcionamiento correcto de las interacciones existentes reportado.

## Problema identificado

Durante la primera implementación, al pasar el mouse sobre una tarjeta no se producía el desplazamiento visual esperado.

La animación inicial no incluía el desplazamiento del estado `hover`, y se revisó la configuración de la animación de entrada para evitar interferencias con `transform`.

## Corrección realizada

Se modificó el CSS para incorporar:

```css
.color-card:hover {
    transform: translateY(-6px);
}
```

También se ajustaron las propiedades de `transition` y `animation`.

## Accesibilidad

Se incluyeron reglas `prefers-reduced-motion` para desactivar los movimientos cuando el usuario así lo solicite mediante su sistema o navegador.

## Resultado

Después de la corrección, el desarrollador confirmó que la animación funcionaba correctamente.

**Resultado final de P5.4:** PASS reportado.

---

# 11. Resumen general de pruebas

| Etapa | Resultado |
|---|---|
| P1 — HTML y CSS | PASS visual |
| P2 — Generación HSL | PASS funcional |
| P3 — Render dinámico | 7/7 |
| P4 — Accesibilidad funcional | 7/7 |
| P5.1 — Copiar HEX | 7/7 |
| P5.2 — Bloqueo de colores | 9/9 |
| P5.3 — Persistencia | 9/9 |
| P5.4 — Animaciones | PASS reportado |

**Total de comprobaciones numeradas reportadas:** 39/39.

Este total incluye P3, P4, P5.1, P5.2 y P5.3. P1, P2 y P5.4 se registran como evaluaciones cualitativas y no se suman artificialmente al total.

Las pruebas fueron realizadas en el entorno de desarrollo local. Su aprobación no constituye todavía una certificación de producción.

---

# 12. Validaciones finales pendientes

## Regresión funcional

- [ ] Repetir el recorrido completo de 6, 8 y 9 colores.
- [ ] Verificar ambos formatos.
- [ ] Confirmar la copia al portapapeles.
- [ ] Confirmar los bloqueos individuales.
- [ ] Confirmar la persistencia después de recargar.
- [ ] Comprobar el comportamiento con datos guardados inválidos.

## Calidad y accesibilidad

- [ ] Medir contraste WCAG.
- [ ] Revisar navegación completa por teclado.
- [ ] Ejecutar auditoría de accesibilidad.
- [ ] Revisar Console y Network.
- [ ] Confirmar el diseño responsive en escritorio y móvil.
- [ ] Verificar preferencias de movimiento reducido.

## Producción

- [ ] Crear o confirmar el repositorio público.
- [ ] Revisar el historial de commits.
- [ ] Publicar mediante GitHub Pages.
- [ ] Comprobar la URL desde una ventana de incógnito.
- [ ] Ejecutar pruebas sobre la versión pública.
- [ ] Confirmar que no existen recursos faltantes.

## Documentación

- [ ] Finalizar README.md.
- [ ] Documentar los prompts reales utilizados.
- [ ] Incorporar capturas de respuestas de IA.
- [ ] Preparar evidencias visuales en Google Drive.
- [ ] Comprobar los enlaces de entrega.

---
## P7 — Validación en GitHub Pages

**Fecha:** 13/12/2026
**Resultado:** 7/7 PASS reportado por el desarrollador.

### Pruebas realizadas

- [x] Generación de 6, 8 y 9 colores.
- [x] Alternancia HEX/HSL.
- [x] Copia de códigos HEX.
- [x] Bloqueo y regeneración de colores.
- [x] Recuperación de colores y bloqueos.
- [x] Animaciones hover.
- [x] Ausencia de nuevos errores en Console.

### Evidencia

Captura del checklist:
https://drive.google.com/file/d/13Kwk9VqJ2S63r2PAJUN4OvrjL1nN8jaE/view

### Pendientes

Auditorías instrumentales de accesibilidad y contraste.

# 13. Conclusión

El Proyecto Integrador M1 — Colorfly Studio se
desarrolló utilizando HTML5, CSS3 y JavaScript Vanilla.

Se implementaron las funcionalidades obligatorias:
generación de paletas de 6, 8 y 9 colores,
alternancia HEX/HSL y renderizado dinámico.

También se incorporaron funcionalidades adicionales:
copia de colores HEX, bloqueo individual,
persistencia con localStorage y animaciones CSS.

El proyecto fue publicado correctamente en
GitHub Pages el 13/12/2026.

La regresión funcional en producción obtuvo
7/7 pruebas satisfactorias reportadas por el
desarrollador.

La documentación, el código fuente y las
evidencias visuales están disponibles en
GitHub y Google Drive.

Permanecen pendientes las auditorías
instrumentales de accesibilidad y contraste.

**Estado general:** Desarrollo completo,
deployment publicado y pruebas funcionales
de producción aprobadas según el registro manual.

**Autor:** Oscar Garnica
**Proyecto:** Colorfly Studio
**Bootcamp:** Soy Henry — Full Stack Developer
**Módulo:** 1 — Proyecto Integrador


---

**Autor:** Oscar Garnica  
**Proyecto:** Colorfly Studio  
**Bootcamp:** Soy Henry — Full Stack Developer  
**Módulo:** 1 — Proyecto Integrador