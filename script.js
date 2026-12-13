
/*
 * COLORFLY STUDIO
 * Proyecto Integrador M1 - Soy Henry
 * P3: Generación y renderizado de paletas
 */

// 1. SELECCIONAR ELEMENTOS DEL DOM

const selectorCantidad = document.getElementById("paletteSize");
const selectorFormato = document.getElementById("colorFormat");
const botonGenerar = document.getElementById("generateBtn");
const contenedorPaleta = document.getElementById("paletteContainer");
const feedback = document.getElementById("feedback");

// Guardaremos aquí la paleta actual
let paletaActual = [];

// 2. GENERAR NÚMEROS ALEATORIOS

function numeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 3. CONVERTIR HSL A HEX

function hslAHex(h, s, l) {
    s = s / 100;
    l = l / 100;

    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs((h / 60) % 2 - 1));
    const m = l - c / 2;

    let r = 0;
    let g = 0;
    let b = 0;

    if (h < 60) {
        [r, g, b] = [c, x, 0];
    } else if (h < 120) {
        [r, g, b] = [x, c, 0];
    } else if (h < 180) {
        [r, g, b] = [0, c, x];
    } else if (h < 240) {
        [r, g, b] = [0, x, c];
    } else if (h < 300) {
        [r, g, b] = [x, 0, c];
    } else {
        [r, g, b] = [c, 0, x];
    }

    function convertirCanal(valor) {
        return Math.round((valor + m) * 255)
            .toString(16)
            .padStart(2, "0");
    }

    return (
        "#" +
        convertirCanal(r) +
        convertirCanal(g) +
        convertirCanal(b)
    ).toUpperCase();
}

// 4. GENERAR UN COLOR CON AMBOS FORMATOS

function generarColor() {
    const h = numeroAleatorio(0, 359);
    const s = numeroAleatorio(45, 90);
    const l = numeroAleatorio(30, 70);

    return {
        hsl: `hsl(${h}, ${s}%, ${l}%)`,
        hex: hslAHex(h, s, l)
    };
}

// 5. GENERAR UN ARRAY DE COLORES

function generarPaleta(cantidad) {
    const colores = [];

    for (let i = 0; i < cantidad; i++) {
        colores.push(generarColor());
    }

    return colores;
}

// 6. MOSTRAR LAS TARJETAS EN EL DOM

function mostrarPaleta() {
    const formato = selectorFormato.value;

    // Eliminar tarjetas anteriores
    contenedorPaleta.replaceChildren();

    // Crear una tarjeta por cada color
    paletaActual.forEach(function(color) {

        const tarjeta = document.createElement("article");
        tarjeta.classList.add("color-card");

        const muestra = document.createElement("div");
        muestra.classList.add("color-swatch");
        muestra.setAttribute("aria-hidden", "true");

        // El color es el único estilo dinámico
        muestra.style.backgroundColor = color.hex;

        const codigo = document.createElement("p");
        codigo.classList.add("color-code");

        codigo.textContent = color[formato];

        tarjeta.appendChild(muestra);
        tarjeta.appendChild(codigo);

        contenedorPaleta.appendChild(tarjeta);
    });
}

// 7. CREAR UNA NUEVA PALETA

function generarNuevaPaleta() {
    const cantidad = Number(selectorCantidad.value);

    // Guardar los nuevos colores
    paletaActual = generarPaleta(cantidad);

    // Actualizar el HTML
    mostrarPaleta();

    // Microfeedback visible y accesible
    feedback.textContent =
        `¡Paleta de ${cantidad} colores generada!`;

    console.log("Paleta actual:", paletaActual);
}

// 8. EVENTOS DEL USUARIO

// Botón principal
botonGenerar.addEventListener(
    "click",
    generarNuevaPaleta
);

// Al cambiar el tamaño, generar una nueva paleta
selectorCantidad.addEventListener(
    "change",
    generarNuevaPaleta
);

// Al cambiar el formato, conservar los colores
selectorFormato.addEventListener(
    "change",
    mostrarPaleta
);

// 9. CREAR LA PRIMERA PALETA AL ABRIR LA PÁGINA

generarNuevaPaleta();
