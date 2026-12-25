const {
    validarComentario,
    crearComentario
} = require("../src/core/comentarios.js");

test('debe validar un comentario correctamente', function () {
    const datos = {
        nombre: 'Juan',
        calificacion: 5
    };
    const resultado = validarComentario(datos);
    expect(resultado).toBeTruthy();
});

test('debe crear un comentario correctamente', function () {
    const datos = {
        nombre: 'Juan',
        calificacion: 5,
        texto: 'Excelente servicio'
    };
    const comentario = crearComentario(datos);
    expect(comentario).toBeTruthy();
    expect(comentario.nombre).toBe('Juan');
    expect(comentario.calificacion).toBe(5);
});

test('debe retornar null al crear comentario inválido', function () {
    const datosInvalidos = {
        nombre: '',
        calificacion: 6
    };
    const resultado = crearComentario(datosInvalidos);
    expect(resultado).toBeNull();
});
