const CREDENCIALES_ADMIN = {
    usuario: "admin",
    password: "demo1234"
};

function validarCredenciales(usuario, password) {
    return usuario === CREDENCIALES_ADMIN.usuario && password === CREDENCIALES_ADMIN.password;
}

// Para Jest
if (typeof module !== "undefined") {
    module.exports = {
        validarCredenciales
    };
}

// Para navegador
if (typeof window !== "undefined") {
    window.authCore = {
        validarCredenciales
    };
}

