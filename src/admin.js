
const Reservas = window.reservasCore;
let panelInicializado = false;

// ================= Inicialización del panel =================

function iniciarPanelAdmin() {

    if (panelInicializado) return;
    panelInicializado = true;

    // ================= Referencias al DOM =================

    const listaReservas = document.querySelector("#listaReservas");
    const inputBuscarNombre = document.querySelector("#buscarNombre");
    const inputFecha = document.querySelector("#filtroFecha");
    const selectEstado = document.querySelector("#filtroEstado");
    const modalCancelarReserva = new bootstrap.Modal(document.getElementById("modalCancelarReserva"));
    const btnConfirmarCancelacion = document.getElementById("btnConfirmarCancelacion");
    let idReservaACancelar = null;

    function mostrarMensaje(texto, tipo = "success") {
        const contenedor = document.getElementById("mensajeAdmin");
        contenedor.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show mb-3" role="alert">
            ${texto}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
    `;
    }

    const NOMBRE_HABITACION = {
        estandar: "Estándar",
        doble: "Doble",
        suite: "Suite",
        familiar: "Familiar"
    };

    function formatearFecha(fechaISO) {
        if (!fechaISO) return "";
        const [anio, mes, dia] = fechaISO.split("-");
        return `${dia}/${mes}/${anio}`;
    }

    function crearCardReserva(reserva) {
        const card = document.createElement("div");
        card.className = "reservation-card";

        const esPendiente = reserva.estado === "Pendiente";
        const claseBadge = esPendiente ? "badge-pendiente" : "badge-confirmada";
        const conDesayuno = reserva.desayuno;
        const conTraslado = reserva.traslado;
        const nombreHabitacion = NOMBRE_HABITACION[reserva.habitacion] || reserva.habitacion;

        card.innerHTML = `
        <div class="row">
            <div class="col-8">
                <div class="guest-name"></div>
                <span class="res-id text-primary">RES-${reserva.id}</span>
                <div class="date-info"><strong>Tel: </strong>${reserva.telefono}</div>
                <div class="date-info"><strong>Email: </strong>${reserva.email}</div>
                ${reserva.solicitud ? `<p class="date-info solicitud"></p>` : ""}
            </div>
            <div class="col-4 text-end">
                <span class="status-badge ${claseBadge}">${reserva.estado.toUpperCase()}</span>
            </div>
        </div>
        <div class="row mt-2 align-items-end">
            <div class="col-md-6">
                <div class="date-info">Check-in: ${formatearFecha(reserva.ingreso)}</div>
                <div class="date-info">Check-out: ${formatearFecha(reserva.salida)}</div>
            </div>
            <div class="col-md-6 text-end room-info-col">
                <div class="room-type">${nombreHabitacion}</div>
                <div class="guest-count">${reserva.huespedes} Huésped(es)</div>
                ${ conDesayuno ? `<div class="guest-count" >Desayuno solicitado</div>` : "" }
                 ${ conTraslado ? `<div class="guest-count" >Traslado solicitado</div>` : "" }
            </div>
        </div>
        ${esPendiente
                ? `<button class="btn btn-action btn-accept" data-id="${reserva.id}" data-accion="aceptar">Aceptar</button>`
                : ""
            }
        <button class="btn btn-action btn-cancel" data-id="${reserva.id}" data-accion="cancelar">Cancelar</button>
    `;
        const nombrePersona = card.querySelector(".guest-name");
        nombrePersona.textContent = reserva.nombre;
        if (reserva.solicitud) {
            const textoSolicitud = card.querySelector(".solicitud");
            textoSolicitud.textContent = `Solicitud: ${reserva.solicitud}`;
        }
        return card;
    }

    function renderizarReservas() {
        const filtros = {
            nombre: inputBuscarNombre ? inputBuscarNombre.value.trim() : "",
            fecha: inputFecha ? inputFecha.value : "",
            estado: selectEstado ? selectEstado.value : ""
        };

        const reservas = Reservas.obtenerReservas();
        const reservasFiltradas = Reservas.filtrarReservas(reservas, filtros);

        listaReservas.innerHTML = "";

        if (reservasFiltradas.length === 0) {
            listaReservas.innerHTML = `<p class="text-muted text-center">No hay reservas para visualizar.</p>`;
            return;
        }

        reservasFiltradas.forEach((reserva) => {
            listaReservas.appendChild(crearCardReserva(reserva));
        });
    }

    // ================= Eventos de las reservas =================

    listaReservas.addEventListener("click", (e) => {
        const boton = e.target.closest("button[data-accion]");
        if (!boton) return;

        const id = Number(boton.dataset.id);

        if (boton.dataset.accion === "aceptar") {
            Reservas.aceptarReserva(id);
            renderizarReservas();
            mostrarMensaje("La reserva fue aceptada correctamente.");
        }

        if (boton.dataset.accion === "cancelar") {
            idReservaACancelar = id;
            modalCancelarReserva.show();
        }
    });

    btnConfirmarCancelacion.addEventListener("click", () => {
        const cancelada = Reservas.cancelarReserva(idReservaACancelar);

        if (cancelada) {
            renderizarReservas();
            mostrarMensaje("La reserva fue cancelada correctamente.", "success");
        } else {
            mostrarMensaje("No se pudo cancelar la reserva.", "danger");
        }

        idReservaACancelar = null;
        modalCancelarReserva.hide();
    });

    // ================= Eventos de los filtros =================

    [inputBuscarNombre, inputFecha, selectEstado].forEach((elemento) => {
        if (elemento) {
            elemento.addEventListener("input", renderizarReservas);
        }
    });

    renderizarReservas();
}
window.iniciarPanelAdmin = iniciarPanelAdmin;
