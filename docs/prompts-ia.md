# 🤖 Documentación del uso de IA

## Proyecto Integrador M1 — Colorfly Studio

**Estudiante:** Oscar Garnica  
**Bootcamp:** Soy Henry — Full Stack Developer  
**Herramienta utilizada:** ChatGPT  
**Proyecto:** Generador de Paletas Interactivo  
**Periodo de desarrollo:** Diciembre de 2026

---

## 1. Objetivo

Documentar cómo se utilizó la inteligencia artificial durante el desarrollo de Colorfly Studio.

La IA se empleó para interpretar requisitos, proponer implementaciones, explicar conceptos técnicos, analizar errores y apoyar el proceso de aprendizaje.

Las respuestas generadas fueron sometidas a pruebas manuales para comprobar su funcionamiento.

## 2. Metodología

El desarrollo siguió un proceso iterativo:

1. Analizar la consigna.
2. Definir los requisitos.
3. Solicitar asistencia mediante ChatGPT.
4. Revisar las explicaciones y el código propuesto.
5. Implementar el código en Visual Studio Code.
6. Ejecutar pruebas con Live Server y DevTools.
7. Detectar problemas.
8. Solicitar correcciones cuando fue necesario.
9. Registrar los resultados.

La inteligencia artificial funcionó como asistente de desarrollo, no como sustituto de las pruebas ni de las decisiones del estudiante.

---

## 3. Interacción 1 — Análisis de requisitos

### Contexto

Se proporcionó a ChatGPT la presentación y posteriormente la consigna oficial del Proyecto Integrador M1 de Soy Henry.

El material incluía las funcionalidades obligatorias, los Extra Credits, el entregable esperado y la rúbrica de evaluación.

### Solicitud realizada

Se compartió la consigna oficial con el objetivo de analizarla y organizar el desarrollo del proyecto.

El contenido comprendía la generación de paletas de 6, 8 y 9 colores, formatos HSL y HEX/RGBA, renderizado dinámico, accesibilidad y documentación.

### Respuesta obtenida

La IA propuso desarrollar el proyecto por etapas:

- Estructura HTML semántica.
- Diseño CSS.
- Generación de colores.
- Renderizado dinámico.
- Accesibilidad.
- Funcionalidades adicionales.
- Documentación y despliegue.

### Decisión tomada

Se decidió utilizar HTML, CSS y JavaScript Vanilla, conservando las tecnologías estudiadas durante el Módulo 1.

También se decidió implementar HSL y HEX, permitiendo alternar su representación.

### Resultado

Se preparó una estructura inicial de archivos y se comenzó el desarrollo de Colorfly Studio.

**Evidencia:** pendiente de incorporar captura de la conversación y la consigna.

---

## 4. Interacción 2 — Generación y renderizado

### Contexto

Se necesitaba generar paletas de diferentes tamaños y crear dinámicamente las tarjetas HTML.

### Asistencia de la IA

ChatGPT proporcionó explicaciones y propuestas de código para:

- Generar números aleatorios.
- Crear colores HSL.
- Convertir HSL a HEX.
- Utilizar arrays de objetos.
- Manipular el DOM.
- Asociar eventos a los controles.

### Evaluación del estudiante

Se realizaron pruebas de seis, ocho y nueve colores desde Chrome DevTools.

También se comprobó que cambiar el formato no debía generar colores nuevos.

### Aprendizaje

Se comprendió la importancia de separar el estado de una aplicación de su representación visual.

La función que genera los colores tiene una responsabilidad diferente de la función que construye las tarjetas HTML.

### Resultado

Se reportaron 7/7 comprobaciones funcionales satisfactorias en la fase P3.

**Evidencia:** incorporar las capturas de DevTools y del generador funcionando.

---

## 5. Interacción 3 — Diagnóstico de animaciones

### Prompt real del estudiante

> solo ayudame a verificar que al pasar el mouse por la tarjeta no hace ninguna animacion

### Problema identificado

Durante la etapa de animaciones, se observó que las tarjetas no realizaban el movimiento esperado al pasar el mouse.

### Respuesta de la IA

ChatGPT explicó que la implementación anterior no incluía el desplazamiento del estado hover y propuso ajustar las propiedades CSS de animación y transición.

Se incorporó `transform: translateY(-6px)` al estado hover y se revisó la interacción entre la animación de entrada y las transiciones.

### Resultado

Después de aplicar la corrección, se confirmó el funcionamiento del efecto visual.

### Confirmación del estudiante

> listo p5.4 pass completo

### Aprendizaje

Una animación de entrada y una transición por interacción son comportamientos distintos.

También se comprendió la necesidad de revisar las propiedades CSS que pueden afectar un mismo elemento.

**Evidencia:** incorporar una captura del prompt, la respuesta de la IA y el resultado visual.

---

## 6. Interacción 4 — Uso de DevTools y localStorage

### Prompt real del estudiante

> por que no puedo copiar y pegar el codigo

### Contexto

Durante la práctica de almacenamiento local, el navegador mostró una advertencia de seguridad al intentar pegar comandos en DevTools.

### Respuesta de la IA

ChatGPT explicó la protección del navegador contra el pegado de código potencialmente malicioso y su relación con los ataques Self-XSS.

También se reforzó que únicamente deben ejecutarse comandos cuyo funcionamiento se comprenda.

### Problemas posteriores

Durante las pruebas se identificaron errores al escribir el nombre de `localStorage` y las comillas de los argumentos.

Se corrigieron los comandos y se comprobó el funcionamiento de:

- `setItem()`
- `getItem()`
- `removeItem()`

### Resultado

Posteriormente se integró almacenamiento local al proyecto y se reportaron 9/9 pruebas satisfactorias de persistencia.

### Aprendizaje

Se comprendió la importancia de la sintaxis exacta de JavaScript, el manejo de datos en el navegador y la revisión de errores en Console.

**Evidencia:** incorporar capturas de las advertencias, los errores corregidos y el estado guardado.

---

## 7. Validación crítica de las respuestas

### ¿La IA respetó las tecnologías solicitadas?

Las implementaciones propuestas para el proyecto utilizaron HTML, CSS y JavaScript Vanilla, sin frameworks externos.

### ¿Se revisó el código?

Se realizaron pruebas en el navegador durante las distintas fases de desarrollo.

### ¿La IA cometió errores?

Se identificó una propuesta de animación que no producía el efecto hover esperado.

El problema se corrigió mediante una nueva iteración.

No todos los errores observados provinieron de la IA: algunos fueron errores de sintaxis introducidos durante pruebas manuales en DevTools.

### ¿Qué decisiones tomó el estudiante?

- Mantener el alcance oficial de Soy Henry.
- Separar la aplicación en fases.
- Utilizar HSL y HEX.
- Realizar pruebas antes de avanzar.
- Reportar errores concretos.
- Confirmar las correcciones.
- Documentar el proceso y los resultados.

### Limitaciones

Las verificaciones funcionales del entorno local no garantizan por sí solas que la versión pública funcione correctamente.

También deben comprobarse la accesibilidad, la integridad de los archivos publicados y el comportamiento en producción.

---

## 8. Evidencia visual requerida

Antes de la entrega se incorporarán capturas que demuestren:

- [ ] Consigna oficial y análisis inicial.
- [ ] Interacciones relevantes con ChatGPT.
- [ ] Propuesta de código generada por IA.
- [ ] Pruebas funcionales del generador.
- [ ] Diagnóstico de la animación hover.
- [ ] Corrección realizada.
- [ ] Pruebas de localStorage.
- [ ] Resultado final de la aplicación.

Las capturas deben corresponder a interacciones y resultados reales.

Se almacenarán en una carpeta compartida de Google Drive cuyo enlace se incorporará antes de la entrega.

---

## 9. Reflexión final

Durante el desarrollo de Colorfly Studio se utilizó inteligencia artificial como herramienta de asistencia técnica y aprendizaje.

La IA permitió organizar requisitos, generar propuestas de código y analizar problemas encontrados durante la implementación.

Una de las experiencias más importantes fue identificar que una solución propuesta podía no producir el comportamiento visual esperado. Esto hizo necesario explicar el problema, revisar la respuesta e implementar una corrección.

También se aprendió que los mensajes de error de DevTools son útiles para identificar problemas de sintaxis y comprender el funcionamiento de JavaScript.

El aprendizaje principal es que la IA puede acelerar el desarrollo, pero sus resultados deben comprenderse, probarse y documentarse.

La responsabilidad de verificar el funcionamiento y la calidad del proyecto sigue correspondiendo al desarrollador.

---

**Autor:** Oscar Garnica  
**Proyecto:** Colorfly Studio  
**Módulo:** 1 — Soy Henry