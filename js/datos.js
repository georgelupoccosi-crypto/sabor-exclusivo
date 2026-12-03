var COMISION_PLATAFORMA = 0.10; 
var NOMBRE_EMPRESA = "Sabor Exclusivo";
var MONEDA = "S/";

var totalUsuariosRegistrados = 12480;
var restaurantesActivos = 500;
var sistemaEnMantenimiento = false; 
var ultimoClienteRegistrado = "Lucía Ramírez"; 
var proximaReservaCodigo = null; 
var fechaProximoEvento = undefined;

var platosEstrella = ["Carne a la piedra", "Lomo saltado", "Fondue de queso", "Ceviche"];
var preciosPlatos = [68.00, 38.00, 42.00, 55.00];

var registroReservas = [
    ["RES-001", "Lucía Ramírez", "Zig Zag", 4, 250.00],
    ["RES-002", "Diego Torres", "Bue", 2, 80.00],
    ["RES-003", "María Fernández", "Chicha", 6, 480.00],
    ["RES-004", "Carlos Mendoza", "Edo Sushi Bar", 3, 210.00]
];

function crearTitulo(texto) {
    var h3 = document.createElement("h3");
    h3.className = "demo-titulo";
    h3.textContent = texto;
    return h3;
}

function crearFila(etiqueta, valor) {
    var div = document.createElement("div");
    div.className = "demo-fila";

    var etiquetaFuerte = document.createElement("strong");
    etiquetaFuerte.textContent = etiqueta.trim() + ":";

    var valorSpan = document.createElement("span");
    valorSpan.textContent = String(valor);

    div.appendChild(etiquetaFuerte);
    div.appendChild(valorSpan);
    return div;
}

function mostrarDatos() {
    var contenedor = document.getElementById("demoDatos");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    contenedor.appendChild(crearTitulo("Variables Globales del Sistema"));
    contenedor.appendChild(crearFila("Nombre de la empresa", NOMBRE_EMPRESA));
    contenedor.appendChild(crearFila("Comisión por reserva", (COMISION_PLATAFORMA * 100) + "%"));
    contenedor.appendChild(crearFila("Usuarios registrados", totalUsuariosRegistrados));
    contenedor.appendChild(crearFila("Restaurantes activos", restaurantesActivos));
    
    contenedor.appendChild(crearFila("¿Sistema en mantenimiento?", sistemaEnMantenimiento ? "Sí" : "No"));

    contenedor.appendChild(crearTitulo("Tipos de Datos (Últimos registros)"));
    contenedor.appendChild(crearFila("Último cliente ", ultimoClienteRegistrado));
    contenedor.appendChild(crearFila("Próximo código ", proximaReservaCodigo));
    contenedor.appendChild(crearFila("Próximo evento ", fechaProximoEvento));

    contenedor.appendChild(crearTitulo("Menú de Platos Estrella"));
    contenedor.appendChild(crearFila("Platos registrados", platosEstrella.join(" | ")));
    contenedor.appendChild(crearFila("Cantidad de platos", platosEstrella.length));
    var indiceMasCaro = 0;
    for (var p = 1; p < preciosPlatos.length; p++) {
        if (preciosPlatos[p] > preciosPlatos[indiceMasCaro]) {
            indiceMasCaro = p;
        }
    }
    contenedor.appendChild(crearFila("Plato más caro", platosEstrella[indiceMasCaro] + " (" + MONEDA + " " + preciosPlatos[indiceMasCaro].toFixed(2) + ")"));

    contenedor.appendChild(crearTitulo("Auditoría de Reservas Recientes (Arreglo 2D)"));
    
    var ingresosTotales = 0;
    var totalComisiones = 0;

    for (var i = 0; i < registroReservas.length; i++) {
        var r = registroReservas[i];
        var fila = document.createElement("div");
        fila.className = "demo-fila";

        var texto = document.createElement("span");
        texto.textContent = r[0] + " - " + r[1] + " (" + r[2] + ") - " + r[3] + " pers. - " + MONEDA + " " + r[4].toFixed(2);
        fila.appendChild(texto);
        contenedor.appendChild(fila);

        ingresosTotales += r[4];
    }

    totalComisiones = ingresosTotales * COMISION_PLATAFORMA;
    var ingresoNetoRestaurantes = ingresosTotales - totalComisiones;

    contenedor.appendChild(crearTitulo("Balance Financiero (Operadores Aritméticos)"));
    contenedor.appendChild(crearFila("Ingresos Brutos Totales", MONEDA + " " + ingresosTotales.toFixed(2)));
    contenedor.appendChild(crearFila("Comisión Sabor Exclusivo (" + (COMISION_PLATAFORMA * 100) + "%)", MONEDA + " " + totalComisiones.toFixed(2)));
    contenedor.appendChild(crearFila("Ganancia Neta Restaurantes", MONEDA + " " + ingresoNetoRestaurantes.toFixed(2)));

    contenedor.appendChild(crearTitulo("Validación de Estado y Metas"));
    
    var metaCumplida = ingresosTotales > 500;
    var buenaRacha = (restaurantesActivos >= 500) && (sistemaEnMantenimiento === false);

    var textoMeta = metaCumplida ? "Sí, meta superada" : "No, meta no alcanzada";
    var textoRacha = buenaRacha ? "Sí, 100% Operativo" : "No, revisar sistema";

    contenedor.appendChild(crearFila("¿Se superó la meta de S/ 500?", textoMeta));
    contenedor.appendChild(crearFila("¿El sistema está operativo?", textoRacha));
}

document.addEventListener("DOMContentLoaded", mostrarDatos);