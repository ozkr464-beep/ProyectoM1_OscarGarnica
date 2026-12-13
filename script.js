
/*
 * COLORFLY STUDIO
 * Proyecto Integrador M1 - Soy Henry
 * P5.2: Bloqueo individual de colores
 */

// 1. ELEMENTOS DEL DOM

const selectorCantidad = document.getElementById("paletteSize");
const selectorFormato = document.getElementById("colorFormat");
const botonGenerar = document.getElementById("generateBtn");
const contenedorPaleta = document.getElementById("paletteContainer");
const feedback = document.getElementById("feedback");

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

// 4. GENERAR UN COLOR

function generarColor() {
    const h = numeroAleatorio(0, 359);
    const s = numeroAleatorio(45, 90);
    const l = numeroAleatorio(30, 70);

    return {
        hsl: `hsl(${h}, ${s}%, ${l}%)`,
        hex: hslAHex(h, s, l),
        bloqueado: false
    };
}

// 5. GENERAR PALETA RESPETANDO BLOQUEOS

function generarPaleta(cantidad) {
    const colores = [];

    for (let i = 0; i < cantidad; i++) {

        // Consultar el color anterior en esta posición
        const colorAnterior = paletaActual[i];

        if (colorAnterior && colorAnterior.bloqueado) {

            // Conservar el color bloqueado
            colores.push(colorAnterior);

        } else {

            // Generar un color nuevo
            colores.push(generarColor());

        }
    }

    return colores;
}

// 6. COPIAR CÓDIGOS HEX

async function copiarColor(hex) {
    try {
        if (!navigator.clipboard?.writeText) {
            throw new Error("Portapapeles no disponible");
        }

        await navigator.clipboard.writeText(hex);

        feedback.textContent = `¡Color ${hex} copiado!`;

        console.log("Color copiado:", hex);

    } catch (error) {
        feedback.textContent =
            `No fue posible copiar ${hex}.`;

        console.error("Error al copiar:", error);
    }
}

// 7. CAMBIAR ESTADO DEL BLOQUEO

function alternarBloqueo(indice) {
    const color = paletaActual[indice];

    if (!color) {
        return;
    }

    // Cambiar de bloqueado a desbloqueado o viceversa
    color.bloqueado = !color.bloqueado;

    // Reconstruir tarjetas y recuperar el foco
    mostrarPaleta(indice);

    // Informar al usuario
    feedback.textContent = color.bloqueado
        ? `Color ${color.hex} bloqueado.`
        : `Color ${color.hex} desbloqueado.`;
}

// 8. MOSTRAR PALETA

function mostrarPaleta(indiceEnfocado = null) {
    const formato = selectorFormato.value;

    // Fragmento para construir antes de insertar al DOM
    const fragmento = document.createDocumentFragment();

    paletaActual.forEach(function(color, indice) {

        // Tarjeta principal
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("color-card");

        // Botón para copiar HEX
        const muestra = document.createElement("button");

        muestra.type = "button";
        muestra.classList.add("color-swatch", "color-action");

        muestra.style.backgroundColor = color.hex;

        muestra.setAttribute(
            "aria-label",
            `Copiar color HEX ${color.hex}`
        );

        muestra.title = `Copiar ${color.hex}`;

        muestra.addEventListener("click", function() {
            copiarColor(color.hex);
        });

        // Código visible según formato seleccionado
        const codigo = document.createElement("p");

        codigo.classList.add("color-code");
        codigo.textContent = color[formato];

        // Botón para bloquear o desbloquear
        const botonBloqueo = document.createElement("button");

        botonBloqueo.type = "button";
        botonBloqueo.classList.add("color-lock");

        // Estado accesible del botón
        botonBloqueo.setAttribute(
            "aria-pressed",
            String(color.bloqueado)
        );

        botonBloqueo.setAttribute(
            "aria-label",
            color.bloqueado
                ? `Desbloquear color ${color.hex}`
                : `Bloquear color ${color.hex}`
        );

        botonBloqueo.textContent = color.bloqueado
            ? "🔒 Bloqueado"
            : "🔓 Bloquear";

        botonBloqueo.addEventListener("click", function() {
            alternarBloqueo(indice);
        });

        // Agregar los elementos a su tarjeta
        tarjeta.appendChild(muestra);
        tarjeta.appendChild(codigo);
        tarjeta.appendChild(botonBloqueo);

        fragmento.appendChild(tarjeta);
    });

    // Sustituir todas las tarjetas al mismo tiempo
    contenedorPaleta.replaceChildren(fragmento);

    // Recuperar el foco después de cambiar un bloqueo
    if (indiceEnfocado !== null) {
        const botones = contenedorPaleta.querySelectorAll(
            ".color-lock"
        );

        botones[indiceEnfocado]?.focus();
    }
}

// 9. GENERAR NUEVA PALETA

function generarNuevaPaleta() {
    const cantidad = Number(selectorCantidad.value);

    // Conservar posiciones bloqueadas y renovar las demás
    paletaActual = generarPaleta(cantidad);

    mostrarPaleta();

    const bloqueados = paletaActual.filter(
        color => color.bloqueado
    ).length;

    feedback.textContent =
        `¡Paleta de ${cantidad} colores generada! ` +
        `${bloqueados} bloqueado(s).`;

    console.log("Paleta actual:", paletaActual);
}

// 10. EVENTOS

botonGenerar.addEventListener(
    "click",
    generarNuevaPaleta
);

selectorCantidad.addEventListener(
    "change",
    generarNuevaPaleta
);

selectorFormato.addEventListener(
    "change",
    () => mostrarPaleta()
);

// 11. PALETA INICIAL

generarNuevaPaleta();

