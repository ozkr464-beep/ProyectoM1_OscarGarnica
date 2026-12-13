
/*
 * COLORFLY STUDIO
 * Proyecto Integrador M1 - Soy Henry
 * P5.1: Copiar colores HEX al portapapeles
 */

// 1. ELEMENTOS DEL DOM

const selectorCantidad = document.getElementById("paletteSize");
const selectorFormato = document.getElementById("colorFormat");
const botonGenerar = document.getElementById("generateBtn");
const contenedorPaleta = document.getElementById("paletteContainer");
const feedback = document.getElementById("feedback");

let paletaActual = [];

// 2. NÚMEROS ALEATORIOS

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

// 4. GENERAR COLOR HSL Y HEX

function generarColor() {
    const h = numeroAleatorio(0, 359);
    const s = numeroAleatorio(45, 90);
    const l = numeroAleatorio(30, 70);

    return {
        hsl: `hsl(${h}, ${s}%, ${l}%)`,
        hex: hslAHex(h, s, l)
    };
}

// 5. CREAR ARRAY DE COLORES

function generarPaleta(cantidad) {
    const colores = [];

    for (let i = 0; i < cantidad; i++) {
        colores.push(generarColor());
    }

    return colores;
}

// 6. COPIAR HEX AL PORTAPAPELES

async function copiarColor(hex) {
    try {
        // Disponible en localhost y sitios HTTPS compatibles.
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
            throw new Error("Portapapeles no disponible");
        }

        await navigator.clipboard.writeText(hex);

        // Confirmación visual y accesible
        feedback.textContent = `¡Color ${hex} copiado!`;

        console.log("Color copiado:", hex);

    } catch (error) {
        feedback.textContent =
            `No fue posible copiar ${hex}.`;

        console.error("Error al copiar:", error);
    }
}

// 7. RENDERIZAR LAS TARJETAS

function mostrarPaleta() {
    const formato = selectorFormato.value;

    // Eliminar tarjetas anteriores
    contenedorPaleta.replaceChildren();

    paletaActual.forEach(function(color) {

        // Tarjeta de color
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("color-card");

        // Botón que muestra el color y permite copiarlo
        const muestra = document.createElement("button");

        muestra.type = "button";
        muestra.classList.add("color-swatch", "color-action");

        // Aplicar el color generado
        muestra.style.backgroundColor = color.hex;

        // Etiqueta accesible para lectores de pantalla
        muestra.setAttribute(
            "aria-label",
            `Copiar color HEX ${color.hex}`
        );

        // Información al pasar el mouse
        muestra.title = `Copiar ${color.hex}`;

        // Evento para copiar el color
        muestra.addEventListener("click", function() {
            copiarColor(color.hex);
        });

        // Código visible HEX o HSL
        const codigo = document.createElement("p");
        codigo.classList.add("color-code");

        codigo.textContent = color[formato];

        // Construir la tarjeta
        tarjeta.appendChild(muestra);
        tarjeta.appendChild(codigo);

        // Agregar la tarjeta al DOM
        contenedorPaleta.appendChild(tarjeta);
    });
}

// 8. GENERAR NUEVA PALETA

function generarNuevaPaleta() {
    const cantidad = Number(selectorCantidad.value);

    paletaActual = generarPaleta(cantidad);

    mostrarPaleta();

    feedback.textContent =
        `¡Paleta de ${cantidad} colores generada!`;

    console.log("Paleta actual:", paletaActual);
}

// 9. EVENTOS

botonGenerar.addEventListener(
    "click",
    generarNuevaPaleta
);

selectorCantidad.addEventListener(
    "change",
    generarNuevaPaleta
);

// Cambiar el formato sin generar colores nuevos
selectorFormato.addEventListener(
    "change",
    mostrarPaleta
);

// 10. PALETA INICIAL

generarNuevaPaleta();
