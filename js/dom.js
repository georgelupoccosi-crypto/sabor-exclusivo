function limpiarDemoDom() {
    var contenedor = document.getElementById("demoDom");
    if (!contenedor) return null;
    contenedor.innerHTML = "";
    return contenedor;
}

function tituloDom(texto, contenedor) {
    var h3 = document.createElement("h3");
    h3.className = "demo-titulo";
    h3.textContent = texto;
    contenedor.appendChild(h3);
}

function lineaDom(etiqueta, valor, contenedor) {
    var div = document.createElement("div");
    div.className = "demo-fila";

    var etiquetaFuerte = document.createElement("strong");
    etiquetaFuerte.textContent = etiqueta + ":";

    var valorSpan = document.createElement("span");
    valorSpan.textContent = valor;

    div.appendChild(etiquetaFuerte);
    div.appendChild(valorSpan);
    contenedor.appendChild(div);
}

function demoGetElementById() {
    var contenedor = limpiarDemoDom();
    if (!contenedor) return;

    tituloDom("getElementById (Buscar Restaurante por ID)", contenedor);

    var restaurante = document.getElementById("restaurante-zigzag");
    if (restaurante) {
        lineaDom("Encontrado", "Sí", contenedor);
        lineaDom("ID del elemento", restaurante.id, contenedor);
        lineaDom("Nombre del restaurante", restaurante.querySelector(".nodo-titulo").textContent, contenedor);
    }
}

function demoQuerySelector() {
    var contenedor = limpiarDemoDom();
    if (!contenedor) return;

    tituloDom("querySelector (Buscar el primer plato)", contenedor);

    var primerPlato = document.querySelector("#arbolDemo .item");
    if (primerPlato) {
        lineaDom("Primer plato encontrado", primerPlato.textContent, contenedor);
        lineaDom("Clase del elemento", primerPlato.className, contenedor);
    }

    var todosPlatos = document.querySelectorAll("#arbolDemo .item");
    lineaDom("Total de platos en el sistema", todosPlatos.length, contenedor);
}

function demoParent() {
    var contenedor = limpiarDemoDom();
    if (!contenedor) return;

    tituloDom("parentElement (Restaurante del plato)", contenedor);

    var plato = document.querySelector("#restaurante-zigzag .item");
    if (plato) {
        lineaDom("Plato seleccionado", plato.textContent, contenedor);
        var padre = plato.parentElement;
        lineaDom("Su padre es la clase", padre.className, contenedor);
        lineaDom("El padre contiene", padre.children.length + " platos", contenedor);
    }
}

function demoChildren() {
    var contenedor = limpiarDemoDom();
    if (!contenedor) return;

    tituloDom("children (Ver Menú del Restaurante)", contenedor);

    var listaPlatos = document.querySelector("#restaurante-zigzag .nodo-hijos");
    if (listaPlatos) {
        var hijos = listaPlatos.children;
        lineaDom("Cantidad de platos", hijos.length, contenedor);

        for (var i = 0; i < hijos.length; i++) {
            lineaDom("Plato " + (i + 1), hijos[i].textContent, contenedor);
        }
    }
}

function demoNext() {
    var contenedor = limpiarDemoDom();
    if (!contenedor) return;

    tituloDom("nextElementSibling (Siguiente plato)", contenedor);

    var platos = document.querySelectorAll("#restaurante-zigzag .item");
    if (platos.length >= 2) {
        var actual = platos[0];
        var siguiente = actual.nextElementSibling;
        lineaDom("Plato actual", actual.textContent, contenedor);
        lineaDom("Siguiente plato en el menú", siguiente.textContent, contenedor);
    }
}

function demoPrevious() {
    var contenedor = limpiarDemoDom();
    if (!contenedor) return;

    tituloDom("previousElementSibling (Plato anterior)", contenedor);

    var platos = document.querySelectorAll("#restaurante-zigzag .item");
    if (platos.length >= 2) {
        var actual = platos[1]; // Selecciona el segundo plato
        var anterior = actual.previousElementSibling;
        lineaDom("Plato actual", actual.textContent, contenedor);
        lineaDom("Plato anterior en el menú", anterior.textContent, contenedor);
    }
}

function demoFirstLast() {
    var contenedor = limpiarDemoDom();
    if (!contenedor) return;

    tituloDom("firstElementChild / lastElementChild", contenedor);

    var listaPlatos = document.querySelector("#restaurante-zigzag .nodo-hijos");
    if (listaPlatos) {
        lineaDom("Primer plato del menú", listaPlatos.firstElementChild.textContent, contenedor);
        lineaDom("Último plato del menú", listaPlatos.lastElementChild.textContent, contenedor);
    }
}
function dosDigitos(numero) {
    return String(numero).padStart(2, "0");
}

function actualizarPendientes() {
    var cuerpo = document.getElementById("tablaPendientes");
    var contador = document.getElementById("statPendientes");
    if (cuerpo && contador) {
        contador.textContent = cuerpo.rows.length;
    }
}

function aprobarRestaurante(boton) {
    var filaOriginal = boton.closest("tr");

    var nombre = filaOriginal.cells[0].textContent;
    var categoria = filaOriginal.cells[2].textContent;

    var hoy = new Date();
    var fechaFormateada = dosDigitos(hoy.getDate()) + "/" + dosDigitos(hoy.getMonth() + 1) + "/" + hoy.getFullYear();

    var nuevaFila = document.createElement("tr");

    var celdaNombre = document.createElement("td");
    celdaNombre.textContent = nombre;

    var celdaCategoria = document.createElement("td");
    celdaCategoria.textContent = categoria;

    var celdaFecha = document.createElement("td");
    celdaFecha.textContent = fechaFormateada;

    var celdaEstado = document.createElement("td");
    var badge = document.createElement("span");
    badge.className = "badge badge-aprobado";
    badge.textContent = "Aprobado";
    celdaEstado.appendChild(badge);

    var celdaAccion = document.createElement("td");
    var enlace = document.createElement("a");
    enlace.href = "panel-restaurante.html";
    enlace.className = "boton-mini boton-aprobar";
    enlace.textContent = "Ver panel";
    celdaAccion.appendChild(enlace);

    nuevaFila.appendChild(celdaNombre);
    nuevaFila.appendChild(celdaCategoria);
    nuevaFila.appendChild(celdaFecha);
    nuevaFila.appendChild(celdaEstado);
    nuevaFila.appendChild(celdaAccion);

    document.getElementById("tablaAprobados").appendChild(nuevaFila);

    filaOriginal.remove();
    actualizarPendientes();

    alert("El restaurante " + nombre + " ha sido aprobado y movido a la lista principal.");
}

function rechazarRestaurante(boton) {
    var fila = boton.closest("tr");
    var nombre = fila.cells[0].textContent;

    if (!confirm("¿Seguro que deseas rechazar la solicitud de " + nombre + "?")) {
        return;
    }

    fila.remove();
    actualizarPendientes();

    alert("El restaurante " + nombre + " ha sido rechazado y eliminado de la lista.");
}

document.addEventListener("DOMContentLoaded", actualizarPendientes);
