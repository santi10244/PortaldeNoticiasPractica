document.addEventListener("DOMContentLoaded", iniciar);

let categoriaActiva = "Todas";

function iniciar() {
    inicializarNoticias();
    mostrarNoticias();
    obtenerDolar();
    cargarTema();
}

function mostrarNoticias() {

    const contenedor = document.getElementById("noticias");
    const noticias = filtrarNoticias(obtenerNoticias());

    contenedor.innerHTML = "";

    if (noticias.length === 0) {
        contenedor.innerHTML = `<p class="sin-resultados">No se encontraron noticias.</p>`;
        return;
    }

    noticias.forEach(noticia => {
        contenedor.innerHTML += `
        <div class="card">
            <img src="${noticia.imagen}">
            <span class="etiqueta">${noticia.categoria}</span>
            <h3>${noticia.titulo}</h3>
            <p>${noticia.descripcion}</p>
        </div>
        `;
    });

}

// Pasa a minúsculas y saca los acentos: "Dólar" queda "dolar"
function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "");
}

function filtrarNoticias(noticias) {

    const busqueda = normalizar(document.getElementById("buscador").value);

    return noticias.filter(noticia => {

        const coincideCategoria =
            categoriaActiva === "Todas" || noticia.categoria === categoriaActiva;

        const coincideTexto =
            normalizar(noticia.titulo).includes(busqueda) ||
            normalizar(noticia.descripcion).includes(busqueda);

        return coincideCategoria && coincideTexto;

    });

}

function seleccionarCategoria(e) {

    categoriaActiva = e.target.dataset.categoria;

    botonesFiltro.forEach(boton => boton.classList.remove("activo"));
    e.target.classList.add("activo");

    mostrarNoticias();

}

const buscador = document.getElementById("buscador");
buscador.addEventListener("input", mostrarNoticias);

const botonesFiltro = document.querySelectorAll(".filtro");
botonesFiltro.forEach(boton => boton.addEventListener("click", seleccionarCategoria));

const themeBtn = document.getElementById("themeBtn");
if (themeBtn) themeBtn.addEventListener("click", cambiarTema);

function cambiarTema() {
    document.body.classList.toggle("dark");
    const tema = document.body.classList.contains("dark") ? "dark" : "light";
    localStorage.setItem("theme", tema);
}

function cargarTema() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
}
