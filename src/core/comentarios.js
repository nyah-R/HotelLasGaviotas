
function validarComentario(datos) {
    const nombreValido = Boolean(datos.nombre && datos.nombre.trim() !== "");
    const calificacionValida = Number(datos.calificacion) >= 1 && Number(datos.calificacion) <= 5;
    return nombreValido && calificacionValida;
}

function crearComentario(datos) {
    if (!validarComentario(datos)) return null;

    return {
        id: Date.now(),
        nombre: datos.nombre.trim(),
        calificacion: Number(datos.calificacion),
        texto: datos.texto ? datos.texto.trim() : ""
    };
}


// Para Jest
if (typeof module !== "undefined") {
    module.exports = {
        validarComentario,
        crearComentario
    };
}


// Para navegador
if (typeof window !== "undefined") {
    window.comentariosCore = {
        validarComentario,
        crearComentario
    };
}
