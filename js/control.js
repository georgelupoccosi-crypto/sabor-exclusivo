var categoriasControl = ["Bares", "Cafeterías", "Restaurantes", "Chifas", "Grills", "Campestres"];

function limpiarDemoControl() {
    var contenedor = document.getElementById("demoControl");
    if (!contenedor) {
        return null;
    }
    contenedor.innerHTML = "";
    return contenedor;
}

function tituloControl(texto, contenedor) {
    var h3 = document.createElement("h3");
    h3.className = "demo-titulo";
    h3.textContent = texto;
    contenedor.appendChild(h3);
}

function mensajeSimple(texto) {
    var contenedor = limpiarDemoControl();
    if (!contenedor) return;
    
    tituloControl("Resultado del Sistema", contenedor);
    
    var parrafo = document.createElement("div");
    parrafo.className = "demo-fila";
    parrafo.textContent = texto;
    contenedor.appendChild(parrafo);
}

function demoIfElse() {
    var aforoMaximo = 50;     
    var entrada = prompt("El aforo máximo de este local es de " + aforoMaximo + " personas.\n¿Cuántas personas vienen en la reserva?");
    if (entrada === null) return;

    var personas = parseInt(entrada);
    if (isNaN(personas) || personas <= 0) {
        alert("Debes ingresar un número válido de personas.");
        return;
    }

    var mensaje = "";
    if (personas <= aforoMaximo) {
        mensaje = "Reserva ACEPTADA. Hay espacio disponible en el local.";
    } else {
        mensaje = "Reserva RECHAZADA. La cantidad de personas excede el aforo máximo permitido.";
    }

    alert(mensaje);
    
    var contenedor = limpiarDemoControl();
    if (contenedor) {
        tituloControl("Validación de Aforo (IF/ELSE)", contenedor);
        
        var div = document.createElement("div");
        div.className = "demo-fila";
        
        var etiqueta = document.createElement("strong");
        etiqueta.textContent = "Personas solicitadas:";
        
        var valor = document.createElement("span");
        valor.textContent = personas + " (Aforo máx: " + aforoMaximo + ")";
        
        div.appendChild(etiqueta);
        div.appendChild(valor);
        contenedor.appendChild(div);

        var div2 = document.createElement("div");
        div2.className = "demo-fila";
        var etiqueta2 = document.createElement("strong");
        etiqueta2.textContent = "Resultado:";
        var valor2 = document.createElement("span");
        valor2.textContent = mensaje;
        div2.appendChild(etiqueta2);
        div2.appendChild(valor2);
        contenedor.appendChild(div2);
    }
}

function demoWhile() {
    var contenedor = limpiarDemoControl();
    if (!contenedor) return;

    tituloControl("Verificando mesas disponibles (while)", contenedor);

    var mesasDisponibles = 5;
    while (mesasDisponibles > 0) {
        var linea = document.createElement("div");
        linea.className = "demo-fila";
        linea.textContent = "Mesa " + mesasDisponibles + " asignada.";
        contenedor.appendChild(linea);
        mesasDisponibles--;
    }
    
    var fin = document.createElement("div");
    fin.className = "demo-fila";
    fin.textContent = "No quedan más mesas libres para hoy.";
    contenedor.appendChild(fin);

    alert("Todas las mesas han sido asignadas.");
}

function demoElseIf() {
    var entrada = prompt("Califica el restaurante del 1 al 5 estrellas:");
    if (entrada === null) return;

    var nota = parseInt(entrada);
    if (isNaN(nota) || nota < 1 || nota > 5) {
        alert("La calificación debe estar entre 1 y 5");
        return;
    }

    var clasificacion = "";
    if (nota === 5) {
        clasificacion = "Excelente (5 estrellas)";
    } else if (nota === 4) {
        clasificacion = "Muy bueno (4 estrellas)";
    } else if (nota === 3) {
        clasificacion = "Bueno (3 estrellas)";
    } else if (nota === 2) {
        clasificacion = "Regular (2 estrellas)";
    } else {
        clasificacion = "Malo (1 estrella)";
    }

    alert("Gracias por tu calificación: " + clasificacion);
    mensajeSimple("Calificación: " + nota + " | Categoría: " + clasificacion);
}

function demoSwitch() {
    var entrada = prompt("Consulta cuántos locales tenemos:\n1. Bares\n2. Cafeterías\n3. Restaurantes\n4. Chifas");
    if (entrada === null) return;

    var opcion = parseInt(entrada);
    var categoria = "";
    var cantidad = 0;

    switch (opcion) {
        case 1:
            categoria = "Bares";
            cantidad = 15;
            break;
        case 2:
            categoria = "Cafeterías";
            cantidad = 28;
            break;
        case 3:
            categoria = "Restaurantes";
            cantidad = 42;
            break;
        case 4:
            categoria = "Chifas";
            cantidad = 12;
            break;
        default:
            categoria = "Opción no válida";
    }

    if (cantidad > 0) {
        alert("En la categoría " + categoria + " tenemos " + cantidad + " locales registrados.");
        mensajeSimple("Categoría: " + categoria + " | Locales disponibles: " + cantidad);
    } else {
        alert(categoria);
    }
}

function demoFor() {
    var contenedor = limpiarDemoControl();
    if (!contenedor) return;

    tituloControl("Mis Reservas Activas (for)", contenedor);

    var misReservas = [
        "Reserva #1: Zig Zag - 18/06/2026",
        "Reserva #2: Bue - 22/06/2026",
        "Reserva #3: Chicha - 02/07/2026"
    ];

    for (var i = 0; i < misReservas.length; i++) {
        var linea = document.createElement("div");
        linea.className = "demo-fila";
        linea.textContent = misReservas[i];
        contenedor.appendChild(linea);
    }
}

function demoForEach() {
    var contenedor = limpiarDemoControl();
    if (!contenedor) return;

    tituloControl("Nuestras Categorías (forEach)", contenedor);

    categoriasControl.forEach(function (categoria, indice) {
        var linea = document.createElement("div");
        linea.className = "demo-fila";
        linea.textContent = "Categoría " + (indice + 1) + ": " + categoria;
        contenedor.appendChild(linea);
    });
}

function demoConfirm() {
    var respuesta = confirm("¿Deseas confirmar tu reserva en Zig Zag para 4 personas?");

    if (respuesta === true) {
        mensajeSimple("Reserva CONFIRMADA. Tu código es: RES-0412");
    } else {
        mensajeSimple("Reserva CANCELADA. Esperamos verte en otra ocasión.");
    }
}