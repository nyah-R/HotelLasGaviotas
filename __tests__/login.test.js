const { validarCredenciales } = require("../src/core/auth.js");

test('acepta usuario y contraseña correctos', () => {
    expect(validarCredenciales("admin", "demo1234")).toBe(true);
});

test('rechaza contraseña incorrecta', () => {
    expect(validarCredenciales("admin", "cualquierCosa")).toBe(false);
});

test('rechaza usuario incorrecto', () => {
    expect(validarCredenciales("otroUsuario", "demo1234")).toBe(false);
});
