document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("formRegistro");
    if (!form) return;

    var radioCliente = document.getElementById("opcion-cliente");
    var radioRestaurante = document.getElementById("opcion-restaurante");
    var bloqueCliente = form.querySelector(".opciones-cliente");
    var bloqueRestaurante = form.querySelector(".opciones-restaurante");

    function activarBloque(bloque, activo) {
        var campos = bloque.querySelectorAll("input, select, textarea");
        for (var i = 0; i < campos.length; i++) {
            campos[i].disabled = !activo;
        }
    }

    function sincronizarPestanas() {
        var esCliente = radioCliente.checked;
        activarBloque(bloqueCliente, esCliente);
        activarBloque(bloqueRestaurante, !esCliente);
    }

    // Guarda el usuario en la lista "usuarios" del localStorage
    function guardarUsuario(correo, usuario, pass, rol) {
        var usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        for (var i = 0; i < usuarios.length; i++) {
            if (usuarios[i].correo === correo) {
                return "correo";
            }
            if (usuarios[i].usuario === usuario) {
                return "usuario";
            }
        }

        usuarios.push({ correo: correo, usuario: usuario, pass: pass, rol: rol });
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        return "ok";
    }

    function mensajeError(resultado) {
        if (resultado === "correo") {
            alert("Ese correo ya está registrado.");
        } else {
            alert("Ese nombre de usuario ya está en uso.");
        }
    }

    radioCliente.addEventListener("change", sincronizarPestanas);
    radioRestaurante.addEventListener("change", sincronizarPestanas);
    sincronizarPestanas();

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        var resultado;

        if (radioCliente.checked) {
            var nombres = document.getElementById("nombres-cli").value.trim();
            var correoCli = document.getElementById("correo-cli").value.trim().toLowerCase();
            var usuarioCli = document.getElementById("usuario-cli").value.trim().toLowerCase();
            var passCli = document.getElementById("password-cli").value.trim();

            resultado = guardarUsuario(correoCli, usuarioCli, passCli, "cliente");
            if (resultado !== "ok") {
                mensajeError(resultado);
                return;
            }
            alert("¡Cuenta creada con éxito!\n\nBienvenido/a a Sabor Exclusivo, " + nombres + ".\nYa puedes iniciar sesión.");
        } else {
            var local = document.getElementById("nombre-local").value.trim();
            var correoRes = document.getElementById("correo-rep").value.trim().toLowerCase();
            var usuarioRes = document.getElementById("usuario-rep").value.trim().toLowerCase();
            var passRes = document.getElementById("password-rep").value.trim();

            resultado = guardarUsuario(correoRes, usuarioRes, passRes, "restaurante");
            if (resultado !== "ok") {
                mensajeError(resultado);
                return;
            }
            alert("¡Solicitud enviada!\n\nEl registro de \"" + local + "\" será revisado por nuestro equipo.\nTe avisaremos por correo cuando sea aprobado.");
        }

        form.reset();
        sincronizarPestanas();
    });
});