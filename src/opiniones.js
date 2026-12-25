import {
    guardarComentarios,
    obtenerComentarios
} from "./storage/comentariosStorage.js";

const { crearComentario } = window.comentariosCore;

// ================= Referencias al DOM =================

const listaOpiniones = document.querySelector("#listaOpiniones");
const formulario = document.querySelector("#formComentario");
const estrellas = document.querySelectorAll(".estrella");
const valorCalificacion = document.getElementById("valorCalificacion");

// ================= Render =================

function crearEstrellas(calificacion) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
        const clase = i <= calificacion ? "" : " star-outline";
        html += `<span class="material-symbols-outlined${clase}">star</span>`;
    }
    return html;
}

function crearCardOpinion(comentario) {
    const col = document.createElement("div");
    col.className = "col-md-4";
    col.innerHTML = `
        <div class="card shadow-sm p-4 border-0 h-100">
            <div class="star-rating mb-3">${crearEstrellas(comentario.calificacion)}</div>
            ${comentario.texto ? `<p class="card-text text-secondary italic mb-4"></p>` : ""}
            <h6 class="comentarista-nombre fw-bold text-teal mb-0"></h6>
        </div>
    `;

    const nombreComentarista = col.querySelector(".comentarista-nombre");
    nombreComentarista.textContent = comentario.nombre;
    
    if (comentario.texto) {
        const textoComentario = col.querySelector(".card-text");
        textoComentario.textContent = `"${comentario.texto}"`;
    }
    return col;
}

function renderizarOpiniones() {
    listaOpiniones.innerHTML = ""; // evita duplicados si esto se llega a llamar más de una vez
    const comentarios = obtenerComentarios();
    comentarios.forEach((comentario) => {
        listaOpiniones.appendChild(crearCardOpinion(comentario));
    });
}

function mostrarMensaje(texto, tipo = "danger") {
    document.getElementById("mensajeComentario").innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show mb-3" role="alert">
            ${texto}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
}

// ================= Lógica de negocio delegada al core/storage =================

function agregarComentario(datos) {
    const comentario = crearComentario(datos);

    if (!comentario) {
        return null;
    }

    const comentarios = obtenerComentarios();
    comentarios.push(comentario);
    guardarComentarios(comentarios);

    return comentario;
}

// ================= Eventos de la interfaz =================

// Selección de calificación mediante estrellas
estrellas.forEach((estrella) => {
    estrella.addEventListener("click", () => {
        const valorSeleccionado = Number(estrella.dataset.valor);
        valorCalificacion.value = valorSeleccionado;

        estrellas.forEach((estrellaActual) => {
            const valorEstrella = Number(estrellaActual.dataset.valor);
            estrellaActual.classList.toggle(
                "activa",
                valorEstrella <= valorSeleccionado
            );
        });
    });
});

// Envío del formulario de comentarios
formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const datos = {
        nombre: document.getElementById("nombreComentario").value,
        calificacion: valorCalificacion.value,
        texto: document.getElementById("textoComentario").value
    };

    const comentario = agregarComentario(datos);

    if (!comentario) {
        mostrarMensaje("Completá tu nombre y seleccioná una calificación para publicar el comentario.");
        return;
    }

    formulario.reset();
    valorCalificacion.value = "";
    estrellas.forEach((estrella) => estrella.classList.remove("activa"));

    listaOpiniones.appendChild(crearCardOpinion(comentario));
    mostrarMensaje("¡Gracias por tu opinión! Tu comentario fue publicado.", "success");
});

// ================= Inicialización =================

renderizarOpiniones();
