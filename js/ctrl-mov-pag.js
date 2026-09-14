// Configuración
const totalPaginas = 4;     // Total de páginas
const baseNombre   = "5fv1-pag"; 
const sufijo       = "-balance.html";

// Obtener nombre del archivo actual
let actual = window.location.pathname.split("/").pop();
if (actual === "" || actual === "index.html") {
    actual = "5fv1-pag1-balance.html";
}

// Extraer número de página actual usando una expresión regular
const match = actual.match(/pag(\d+)/);
let paginaActual = match ? parseInt(match[1], 10) : 1;

// Calcular páginas siguiente y anterior
const pagAnterior = paginaActual > 1 ? paginaActual - 1 : null;
const pagSiguiente = paginaActual < totalPaginas ? paginaActual + 1 : null;

// Obtener referencias a los botones
const btnBack = document.getElementById("rw");
const btnNext = document.getElementById("ff");

// Asignar enlaces dinámicos
if (pagAnterior) {
    if (pagAnterior === 1) {
        btnBack.href = "index.html";
    } else {
        btnBack.href = `${baseNombre}${pagAnterior}${sufijo}`;
    }
} else {
    // Deshabilitar botón atrás
    btnBack.removeAttribute("href");
    btnBack.querySelector("img").src = "./img/btn_rw_disabled.gif";
}

if (pagSiguiente) {
    btnNext.href = `${baseNombre}${pagSiguiente}${sufijo}`;
} else {
    // Deshabilitar botón siguiente
    btnNext.removeAttribute("href");
    btnNext.querySelector("img").src = "./img/btn_ff_disabled.gif";
}
