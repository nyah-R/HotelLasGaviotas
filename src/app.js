const Reservas = window.reservasCore;

// ================= Referencias al DOM =================

const formulario = document.querySelector("#formReserva");

// ================= Mensajes =================

function mostrarMensaje(texto, tipo = "danger") {
    const contenedor = document.getElementById("mensajeReserva");
    contenedor.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show mb-3" role="alert">
            ${texto}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
}

// ================= Lectura del formulario =================

function leerDatosFormulario() {
    return {
        nombre: document.getElementById("nombre").value.trim(),
        telefono: document.getElementById("telefono").value.trim(),
        email: document.getElementById("email").value.trim(),
        habitacion: document.getElementById("habitacion").value,
        huespedes: Number(document.getElementById("huespedes").value),
        ingreso: document.getElementById("ingreso").value,
        salida: document.getElementById("salida").value,
        solicitud: document.getElementById("solicitud").value.trim(),
        desayuno: document.getElementById("breakfast").checked,
        traslado: document.getElementById("transfer").checked
    };
}

// ================= Validación  =================

function validarDatosReserva(datos) {
    if (datos.nombre === "") {
        return "Por favor, ingrese su nombre completo.";
    }

    if (!Reservas.validarTelefono(datos.telefono)) {
        return "El número de teléfono ingresado no es válido. Debe comenzar con 09 y contener 9 dígitos.";
    }

    if (!Reservas.validarEmail(datos.email)) {
        return "El correo electrónico ingresado no es válido. Debe corresponder a un dominio @gmail.com.";
    }

    if (datos.habitacion === "") {
        return "Por favor, seleccione un tipo de habitación.";
    }

    if (!Reservas.validarHuespedes(datos.habitacion, datos.huespedes)) {
        return "La cantidad de huéspedes ingresada no es válida para el tipo de habitación seleccionado.";
    }

    if (datos.ingreso === "" || datos.salida === "") {
        return "Por favor, complete la fecha de ingreso y de salida.";
    }

    if (!Reservas.validarFechas(datos.ingreso, datos.salida)) {
        return "Las fechas ingresadas no son válidas. Verifique que la fecha de ingreso no sea anterior a hoy y que la fecha de salida sea posterior a la de ingreso.";
    }

    return null;
}

// ================= Eventos de la interfaz =================

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const datos = leerDatosFormulario();
    const error = validarDatosReserva(datos);

    if (error) {
        mostrarMensaje(error);
        return;
    }

    Reservas.agregarReserva(datos);
    formulario.reset();
    mostrarMensaje(
        "Su solicitud de reserva fue registrada correctamente. En breve nos pondremos en contacto para confirmar la disponibilidad.",
        "success"
    );
});
