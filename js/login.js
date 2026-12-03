document.addEventListener("DOMContentLoaded", function () {
    var formLogin = document.getElementById("formLogin");
    if (!formLogin) return;

    // Usuarios fijos de prueba
    var usuariosRegistrados = [
        { correo: "admin@saborexclusivo.com", usuario: "admin", pass: "12345678", rol: "admin" },
        { correo: "cliente@gmail.com", usuario: "cliente", pass: "123456", rol: "cliente" },
        { correo: "zigzag@restaurante.com", usuario: "zigzag", pass: "123456", rol: "restaurante" }
    ];

    // Se suman los usuarios que se registraron desde el formulario
    var guardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    usuariosRegistrados = usuariosRegistrados.concat(guardados);

    formLogin.addEventListener("submit", function (e) {
        e.preventDefault();

        var usuarioInput = document.getElementById("usuario-login").value.trim().toLowerCase();
        var passwordInput = document.getElementById("password-login").value.trim();

        if (usuarioInput === "" || passwordInput === "") {
            alert("Por favor, completa todos los campos.");
            return;
        }

        var usuarioEncontrado = null;

        for (var i = 0; i < usuariosRegistrados.length; i++) {
            var u = usuariosRegistrados[i];
            if (u.correo === usuarioInput || u.usuario === usuarioInput) {
                if (u.pass === passwordInput) {
                    usuarioEncontrado = u;
                }
            }
        }

        if (usuarioEncontrado !== null) {
            alert("Bienvenido al sistema: " + usuarioEncontrado.rol.toUpperCase());

            if (usuarioEncontrado.rol === "admin") {
                window.location.href = "panel-admin.html";
            } else if (usuarioEncontrado.rol === "cliente") {
                window.location.href = "panel-cliente.html";
            } else if (usuarioEncontrado.rol === "restaurante") {
                window.location.href = "panel-restaurante.html";
            }
        } else {
            alert("Error: Correo o contraseña incorrectos.");
        }
    });
});