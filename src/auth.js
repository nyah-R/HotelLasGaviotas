
document.addEventListener("DOMContentLoaded", () => {

    // ================= Referencias al DOM =================

    const panelAdmin = document.getElementById("panelAdmin");
    const modalLogin = new bootstrap.Modal(document.getElementById("modalLoginAdmin"));
    const formLogin = document.getElementById("formLogin");
    const btnCancelarLogin = document.getElementById("btnCancelarLogin");

    // ================= Mensajes =================

    function mostrarMensajeLogin(texto) {
        document.getElementById("mensajeLogin").innerHTML = `
            <div class="alert alert-danger mb-3" role="alert">${texto}</div>
        `;
    }

    // ================= Verificación de sesión =================

    const yaAutenticado = sessionStorage.getItem("adminAutenticado") === "true";

    if (yaAutenticado) {
        panelAdmin.classList.remove("d-none");
        iniciarPanelAdmin();
    } else {
        modalLogin.show();
    }

    // ================= Eventos =================

    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();

        const usuario = document.getElementById("usuarioLogin").value.trim();
        const password = document.getElementById("passwordLogin").value;

        if (window.authCore.validarCredenciales(usuario, password)) {
            sessionStorage.setItem("adminAutenticado", "true");
            panelAdmin.classList.remove("d-none");
            modalLogin.hide();
            iniciarPanelAdmin();
        } else {
            mostrarMensajeLogin("Usuario o contraseña incorrectos.");
        }
    });

    btnCancelarLogin.addEventListener("click", () => {
        window.location.href = "index.html";
    });
});
