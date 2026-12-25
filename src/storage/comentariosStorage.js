
//============= Constantes ========================

const STORAGE_KEY = "comentarios";

const COMENTARIOS_POR_DEFECTO = [
    {
        id: 1, nombre: "Elena Rodríguez", calificacion: 5,
        texto: "Una estancia inolvidable. La atención al detalle y la cercanía a la playa hicieron que nuestras vacaciones fueran perfectas."
    },
    {
        id: 2, nombre: "Marco Valenzuela", calificacion: 4,
        texto: "Las habitaciones tienen un diseño boutique muy cuidado."
    },
    {
        id: 3, nombre: "Sofía Méndez", calificacion: 5,
        texto: "Excelente ubicación, a solo unos pasos del mar. El desayuno es una experiencia que hay que vivir."
    }
];

// ================= Gestión de comentarios =================

export function obtenerComentarios() {
    const guardados = localStorage.getItem(STORAGE_KEY);

    if (guardados === null) {
        guardarComentarios(COMENTARIOS_POR_DEFECTO);
        return COMENTARIOS_POR_DEFECTO;
    }

    return JSON.parse(guardados);
}

export function guardarComentarios(comentarios) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(comentarios));
}
