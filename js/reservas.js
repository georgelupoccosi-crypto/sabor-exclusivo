document.addEventListener("DOMContentLoaded", function () {
    var formReserva = document.getElementById("formReserva");
    if (!formReserva) return;

    var campoFecha = document.getElementById("fecha-res");

    function fechaLocalISO(fecha) {
        var mes = String(fecha.getMonth() + 1).padStart(2, "0");
        var dia = String(fecha.getDate()).padStart(2, "0");
        return fecha.getFullYear() + "-" + mes + "-" + dia;
    }

    function formatearFecha(valorISO) {
        var partes = valorISO.split("-");
        return partes[2] + "/" + partes[1] + "/" + partes[0];
    }

    var hoyISO = fechaLocalISO(new Date());
    campoFecha.setAttribute("min", hoyISO);

    formReserva.addEventListener("submit", function (e) {
        e.preventDefault();

        var nombre = document.getElementById("nombre-res").value.trim();
        var localSelect = document.getElementById("local-res");
        var local = localSelect.options[localSelect.selectedIndex].text;
        var fecha = campoFecha.value;
        var hora = document.getElementById("hora-res").value;
        var personas = parseInt(document.getElementById("personas").value, 10);

        if (fecha < hoyISO) {
            alert("La fecha de la reserva no puede ser anterior a hoy.");
            campoFecha.focus();
            return;
        }

        if (isNaN(personas) || personas < 1 || personas > 50) {
            alert("El número de personas debe estar entre 1 y 50.");
            return;
        }

        var confirmar = confirm("Hola " + nombre + ",\n\n¿Confirmas tu reserva en " + local + " para " + personas + " personas el día " + formatearFecha(fecha) + " a las " + hora + "?");

        if (confirmar === true) {
            var numeroAleatorio = Math.floor(Math.random() * 900) + 100;
            var codigoReserva = "RES-" + numeroAleatorio;

            alert("¡Reserva Confirmada con éxito!\n\nTu código es: " + codigoReserva + "\nPor favor, preséntalo al llegar al local.");

            formReserva.reset();
            document.getElementById("personas").value = 2;
        } else {
            alert("Reserva cancelada. Puedes modificar los datos y volver a intentarlo.");
        }
    });
});
