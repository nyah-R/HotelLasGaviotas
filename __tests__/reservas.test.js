
const {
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
} = require("../src/core/reservas");

// Simulación de localStorage para poder testear en Node

beforeEach(() => {
    let store = {};

    global.localStorage = {
        getItem: (key) => (key in store ? store[key] : null),
        setItem: (key, value) => { store[key] = String(value); },
        removeItem: (key) => { delete store[key]; },
        clear: () => { store = {}; }
    };
});

describe("validarTelefono", () => {
    test("acepta un teléfono válido", () => {
        expect(validarTelefono("091234567")).toBe(true);
    });

    test("rechaza un teléfono que no empieza con 09", () => {
        expect(validarTelefono("081234567")).toBeFalsy();
    });
});

describe("validarEmail", () => {
    test("acepta un email @gmail.com", () => {
        expect(validarEmail("juan@gmail.com")).toBeTruthy();
    });

    test("rechaza otro dominio", () => {
        expect(validarEmail("juan@hotmail.com")).toBeFalsy();
    });
});

describe("validarHuespedes", () => {
    test("acepta la capacidad máxima de la habitación", () => {
        expect(validarHuespedes("doble", 4)).toBe(true);
    });

    test("rechaza más huéspedes que la capacidad", () => {
        expect(validarHuespedes("suite", 3)).toBeFalsy();
    });
});

describe("agregarReserva", () => {
    test("crea la reserva con estado Pendiente", () => {
        const reserva = agregarReserva({
            nombre: "Ana", habitacion: "doble", huespedes: 2,
            ingreso: "2026-08-01", salida: "2026-08-05"
        });
        expect(reserva.estado).toEqual("Pendiente");
    });

    test("cada reserva tiene un id mayor o igual al anterior", () => {
        const r1 = agregarReserva({ nombre: "Ana", habitacion: "doble", huespedes: 2, ingreso: "2026-08-01", salida: "2026-08-05" });
        const r2 = agregarReserva({ nombre: "Luis", habitacion: "suite", huespedes: 2, ingreso: "2026-08-02", salida: "2026-08-06" });
        expect(r2.id).toBeGreaterThanOrEqual(r1.id);
    });
});

describe("aceptarReserva / cancelarReserva", () => {
    test("aceptar cambia el estado a Confirmada", () => {
        const reserva = agregarReserva({ nombre: "Ana", habitacion: "doble", huespedes: 2, ingreso: "2026-08-01", salida: "2026-08-05" });
        const actualizada = aceptarReserva(reserva.id);
        expect(actualizada.estado).toEqual("Confirmada");
    });

    test("cancelar elimina la reserva", () => {
        const reserva = agregarReserva({ nombre: "Ana", habitacion: "doble", huespedes: 2, ingreso: "2026-08-01", salida: "2026-08-05" });
        cancelarReserva(reserva.id);
        expect(obtenerReservas().length).toBe(0);
    });

    test("cancelar un id inexistente devuelve false", () => {
        expect(cancelarReserva(999999)).toBeFalsy();
    });
});
