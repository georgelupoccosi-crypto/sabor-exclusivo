// Manejo común de formularios sencillos (contacto, suscripción, perfil).
// Cada formulario declara su mensaje con data-confirmacion.
// Si además lleva data-sin-reset, los datos se conservan después de enviar.
document.addEventListener("DOMContentLoaded", function () {
    var formularios = document.querySelectorAll("form[data-confirmacion]");

    for (var i = 0; i < formularios.length; i++) {
        formularios[i].addEventListener("submit", function (e) {
            e.preventDefault();

            alert(this.getAttribute("data-confirmacion").replace(/\\n/g, "\n"));

            if (!this.hasAttribute("data-sin-reset")) {
                this.reset();
            }
        });
    }
});
