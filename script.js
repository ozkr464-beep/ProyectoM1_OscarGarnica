
/*
 * COLORFLY STUDIO
 * Proyecto Integrador M1 - Soy Henry
 * P5.3: Persistencia de paletas con localStorage
 */

// 1. ELEMENTOS DEL DOM

const selectorCantidad = document.getElementById("paletteSize");
const selectorFormato = document.getElementById("colorFormat");
const botonGenerar = document.getElementById("generateBtn");
const contenedorPaleta = document.getElementById("paletteContainer");
const feedback = document.getElementById("feedback");

// Clave utilizada para guardar nuestros datos
const CLAVE_STORAGE = "colorfly-paleta-v1";

// Estado actual de la aplicación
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
        const colorAnterior = paletaActual[i];

        if (colorAnterior && colorAnterior.bloqueado) {
            colores.push(colorAnterior);
        } else {
            colores.push(generarColor());
        }
    }

    return colores;
}

// 6. GUARDAR EL ESTADO EN LOCALSTORAGE

function guardarEstado() {
    const estado = {
        cantidad: Number(selectorCantidad.value),
        formato: selectorFormato.value,
        colores: paletaActual
    };

    try {
        // Convertimos el objeto a texto JSON
        const textoJSON = JSON.stringify(estado);

        // Guardamos la información en el navegador
        localStorage.setItem(CLAVE_STORAGE, textoJSON);

        console.log("Estado guardado:", estado);

    } catch (error) {
        // La aplicación puede seguir funcionando
        // aunque el almacenamiento esté deshabilitado.
        console.warn("No se pudo guardar la paleta:", error);
    }
}

// 7. VALIDAR LOS DATOS GUARDADOS

function estadoEsValido(estado) {
    if (!estado || typeof estado !== "object") {
        return false;
    }

    const cantidadesValidas = [6, 8, 9];
    const formatosValidos = ["hex", "hsl"];

    if (!cantidadesValidas.includes(estado.cantidad)) {
        return false;
    }

    if (!formatosValidos.includes(estado.formato)) {
        return false;
    }

    if (!Array.isArray(estado.colores)) {
        return false;
    }

    if (estado.colores.length !== estado.cantidad) {
        return false;
    }

    // Comprobar la estructura de cada color
    return estado.colores.every(function(color) {
        if (!color || typeof color !== "object") {
            return false;
        }

        const hexValido =
            typeof color.hex === "string" &&
            /^#[0-9A-F]{6}$/i.test(color.hex);

        const hslValido =
            typeof color.hsl === "string" &&
            /^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/.test(
                color.hsl
            );

        const bloqueoValido =
            typeof color.bloqueado === "boolean";

        return hexValido && hslValido && bloqueoValido;
    });
}

// 8. RECUPERAR EL ESTADO GUARDADO

function recuperarEstado() {
    try {
        const textoGuardado = localStorage.getItem(CLAVE_STORAGE);

        // No hay una paleta guardada todavía
        if (textoGuardado === null) {
            return false;
        }

        // Convertir el texto JSON nuevamente a objeto
        const estado = JSON.parse(textoGuardado);

        if (!estadoEsValido(estado)) {
            console.warn("Los datos guardados no son válidos.");
            return false;
        }

        // Recuperar los controles
        selectorCantidad.value = String(estado.cantidad);
        selectorFormato.value = estado.formato;

        // Recuperar los colores y sus bloqueos
        paletaActual = estado.colores;

        // Mostrar la paleta recuperada
        mostrarPaleta();

        feedback.textContent =
            "¡Se recuperó tu última paleta guardada!";

        console.log("Estado recuperado:", estado);

        return true;

    } catch (error) {
        console.warn("No se pudo recuperar la paleta:", error);
        return false;
    }
}

// 9. COPIAR COLOR HEX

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

// 10. BLOQUEAR Y DESBLOQUEAR COLORES

function alternarBloqueo(indice) {
    const color = paletaActual[indice];

    if (!color) {
        return;
    }

    color.bloqueado = !color.bloqueado;

    // Reconstruir las tarjetas y recuperar el foco
    mostrarPaleta(indice);

    // NUEVO: guardar el cambio de bloqueo
    guardarEstado();

    feedback.textContent = color.bloqueado
        ? `Color ${color.hex} bloqueado.`
        : `Color ${color.hex} desbloqueado.`;
}

// 11. MOSTRAR LAS TARJETAS

function mostrarPaleta(indiceEnfocado = null) {
    const formato = selectorFormato.value;

    const fragmento = document.createDocumentFragment();

    paletaActual.forEach(function(color, indice) {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("color-card");

        // Botón para copiar el color
        const muestra = document.createElement("button");
        muestra.type = "button";

        muestra.classList.add(
            "color-swatch",
            "color-action"
        );

        muestra.style.backgroundColor = color.hex;

        muestra.setAttribute(
            "aria-label",
            `Copiar color HEX ${color.hex}`
        );

        muestra.title = `Copiar ${color.hex}`;

        muestra.addEventListener("click", function() {
            copiarColor(color.hex);
        });

        // Código del color en formato HEX o HSL
        const codigo = document.createElement("p");

        codigo.classList.add("color-code");
        codigo.textContent = color[formato];

        // Botón de bloqueo
        const botonBloqueo = document.createElement("button");
        botonBloqueo.type = "button";

        botonBloqueo.classList.add("color-lock");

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

        // Construcción de la tarjeta
        tarjeta.appendChild(muestra);
        tarjeta.appendChild(codigo);
        tarjeta.appendChild(botonBloqueo);

        fragmento.appendChild(tarjeta);
    });

    contenedorPaleta.replaceChildren(fragmento);

    // Recuperar el foco después de bloquear un color
    if (indiceEnfocado !== null) {
        const botones = contenedorPaleta.querySelectorAll(
            ".color-lock"
        );

        botones[indiceEnfocado]?.focus();
    }
}

// 12. GENERAR NUEVA PALETA

function generarNuevaPaleta() {
    const cantidad = Number(selectorCantidad.value);

    paletaActual = generarPaleta(cantidad);

    mostrarPaleta();

    // NUEVO: guardar la nueva paleta
    guardarEstado();

    const bloqueados = paletaActual.filter(
        color => color.bloqueado
    ).length;

    feedback.textContent =
        `¡Paleta de ${cantidad} colores generada! ` +
        `${bloqueados} bloqueado(s).`;

    console.log("Paleta actual:", paletaActual);
}

// 13. EVENTOS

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
    function() {
        // Cambiar solamente la representación
        mostrarPaleta();

        // NUEVO: recordar el formato seleccionado
        guardarEstado();
    }
);

// 14. INICIALIZAR COLORFLY STUDIO

// Primero intentamos recuperar una paleta existente.
// Solo generamos una nueva cuando no hay una válida.

if (!recuperarEstado()) {
    generarNuevaPaleta();
}
