
const STORAGE_KEY = "reservas";

const CAPACIDAD = {
    estandar: 2,
    doble: 4,
    suite: 2,
    familiar: 6
};

function validarTelefono(telefono) {
    return /^09\d{7}$/.test(telefono);
}

function validarEmail(email) {
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(email);
}

function validarHuespedes(tipoHabitacion, cantidad) {
    return cantidad > 0 && cantidad <= CAPACIDAD[tipoHabitacion];
}

function validarFechas(ingreso, salida) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const fechaIngreso = new Date(`${ingreso}T00:00:00`);
    const fechaSalida = new Date(`${salida}T00:00:00`);

    return fechaIngreso >= hoy && fechaSalida > fechaIngreso;
}

function obtenerReservas() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function guardarReservas(reservas) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
}

function agregarReserva(datos) {
    const reservas = obtenerReservas();

    const reserva = {
        id: Date.now(),
        nombre: datos.nombre,
        telefono: datos.telefono,
        email: datos.email,
        habitacion: datos.habitacion,
        huespedes: Number(datos.huespedes),
        ingreso: datos.ingreso,
        salida: datos.salida,
        solicitud: datos.solicitud || "",
        estado: "Pendiente",
        desayuno: datos.desayuno,
        traslado: datos.traslado
    };

    reservas.push(reserva);
    guardarReservas(reservas);

    return reserva;
}

// --- HU-07 Visualizar reservas / HU-09 Filtrar reservas ---
function filtrarReservas(reservas, filtros = {}) {
    const { nombre = "", fecha = "", estado = "" } = filtros;

    return reservas.filter((r) => {
        const coincideNombre = nombre === "" ||
            r.nombre.toLowerCase().includes(nombre.toLowerCase());

        const coincideFecha = fecha === "" ||
            r.ingreso === fecha || r.salida === fecha;

        const coincideEstado = estado === "" ||
            estado === "Todos" ||
            r.estado.toLowerCase() === estado.toLowerCase();

        return coincideNombre && coincideFecha && coincideEstado;
    });
}

// --- HU-08 Aceptar reserva ---
function aceptarReserva(id) {
    const reservas = obtenerReservas();
    const reserva = reservas.find((r) => r.id === id);

    if (!reserva) return null;

    reserva.estado = "Confirmada";
    guardarReservas(reservas);

    return reserva;
}

// --- HU-10 Cancelar reserva ---
function cancelarReserva(id) {
    const reservas = obtenerReservas();
    const reservasFiltradas = reservas.filter((r) => r.id !== id);

    if (reservasFiltradas.length === reservas.length) return false;

    guardarReservas(reservasFiltradas);
    return true;
}

// Para Jest
if (typeof module !== "undefined") {
    module.exports = {
        validarTelefono,
        validarEmail,
        validarHuespedes,
        validarFechas,
        obtenerReservas,
        guardarReservas,
        agregarReserva,
        filtrarReservas,
        aceptarReserva,
        cancelarReserva
    };
}

// Para navegador
if (typeof window !== "undefined") {
    window.reservasCore = {
        validarTelefono,
        validarEmail,
        validarHuespedes,
        validarFechas,
        obtenerReservas,
        guardarReservas,
        agregarReserva,
        filtrarReservas,
        aceptarReserva,
        cancelarReserva
    };
}
