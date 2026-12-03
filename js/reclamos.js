document.addEventListener("DOMContentLoaded", function () {
    var formReclamo = document.getElementById("formReclamo");
    if (!formReclamo) return;

    formReclamo.addEventListener("submit", function (e) {

        e.preventDefault(); 

        var nombre = document.getElementById("nombre-rec").value;
        var tipoSelect = document.getElementById("tipo-reclamo");
        var tipo = tipoSelect.options[tipoSelect.selectedIndex].text;

        var confirmar = confirm("Hola " + nombre + ",\n\n¿Estás seguro de enviar este " + tipo + "?\nLa información ingresada será evaluada por nuestro equipo legal.");

        if (confirmar === true) {
            var numeroAleatorio = Math.floor(Math.random() * 9000) + 1000;
            var codigoReclamo = "REC-" + numeroAleatorio;

            alert("¡" + tipo + " registrado con éxito!\n\nTu código de seguimiento es: " + codigoReclamo + "\nPor favor, guarda este código. Recibirás una respuesta en un plazo máximo de 30 días calendario.");
            
            formReclamo.reset();
        } else {

            alert("Envío cancelado. Puedes seguir editando el formulario.");
        }
    });
});