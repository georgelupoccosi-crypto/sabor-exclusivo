// ============================================================
// Gestión del menú del restaurante (interfaz del CRUD)
// Usa las clases Plato y MenuRestaurante de clases.js
// ============================================================

const menu = new MenuRestaurante();
let idEnEdicion = null;   // null = modo agregar, número = modo editar

function obtener(id) {
    return document.getElementById(id);
}

// ---------- MODAL ----------
function abrirModalPlato() {
    idEnEdicion = null;
    obtener("tituloModalPlato").textContent = "Agregar Nuevo Plato";
    obtener("btnGuardarPlato").textContent = "Guardar Plato";
    obtener("modalPlato").classList.add("modal-visible");
}

function abrirModalEditar(id) {
    const plato = menu.buscarPorId(id);
    if (!plato) {
        return;
    }
    idEnEdicion = id;
    obtener("tituloModalPlato").textContent = "Editar Plato";
    obtener("btnGuardarPlato").textContent = "Guardar cambios";
    obtener("nuevo-nombre").value = plato.nombre;
    obtener("nuevo-precio").value = plato.precio;
    obtener("nuevo-desc").value = plato.descripcion;
    obtener("modalPlato").classList.add("modal-visible");
}

function cerrarModalPlato() {
    obtener("modalPlato").classList.remove("modal-visible");
    obtener("nuevo-nombre").value = "";
    obtener("nuevo-precio").value = "";
    obtener("nuevo-desc").value = "";
    obtener("nuevo-img").value = "";
    idEnEdicion = null;
}

// ---------- INSERTAR / EDITAR ----------
function guardarNuevoPlato() {
    const nombre = obtener("nuevo-nombre").value.trim();
    const precio = obtener("nuevo-precio").value;
    const descripcion = obtener("nuevo-desc").value.trim() || "Plato delicioso de la casa.";
    const inputImagen = obtener("nuevo-img");

    if (nombre === "" || precio === "") {
        alert("Por favor, completa al menos el nombre y el precio.");
        return;
    }

    const precioNumero = parseFloat(precio);
    if (isNaN(precioNumero) || precioNumero <= 0) {
        alert("El precio debe ser un número mayor que cero.");
        return;
    }

    if (inputImagen.files && inputImagen.files[0]) {
        const lector = new FileReader();
        lector.onload = function (e) {
            aplicarGuardado(nombre, descripcion, precioNumero, e.target.result);
        };
        lector.readAsDataURL(inputImagen.files[0]);
    } else {
        aplicarGuardado(nombre, descripcion, precioNumero, null);
    }
}

function aplicarGuardado(nombre, descripcion, precio, imagen) {
    if (idEnEdicion === null) {
        menu.agregar(nombre, descripcion, precio, imagen || "img/destacado1.jpg");
        alert("¡El plato '" + nombre + "' se ha agregado exitosamente al menú!");
    } else {
        menu.editar(idEnEdicion, nombre, descripcion, precio, imagen);
        alert("El plato '" + nombre + "' se actualizó correctamente.");
    }
    cerrarModalPlato();
    mostrarMenu();
}

// ---------- ELIMINAR ----------
function eliminarPlato(id) {
    const plato = menu.buscarPorId(id);
    if (!plato) {
        return;
    }
    if (confirm("¿Eliminar '" + plato.nombre + "' del menú?")) {
        menu.eliminar(id);
        mostrarMenu();
    }
}

// ---------- MOSTRAR (con búsqueda y orden) ----------
function crearBoton(texto, clase, accion) {
    const boton = document.createElement("a");
    boton.href = "javascript:void(0)";
    boton.className = "boton " + clase;
    boton.textContent = texto;
    boton.addEventListener("click", accion);
    return boton;
}

function crearTarjeta(plato) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "card";

    const imagen = document.createElement("img");
    imagen.src = plato.imagen;
    imagen.alt = plato.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = plato.nombre;

    const texto = document.createElement("p");
    texto.textContent = plato.descripcion;

    const parrafoPrecio = document.createElement("p");
    const precioFuerte = document.createElement("strong");
    precioFuerte.textContent = plato.etiquetaPrecio();
    parrafoPrecio.appendChild(precioFuerte);

    const detalle = document.createElement("p");
    detalle.className = "detalle-plato";
    detalle.textContent = "Con IGV: S/ " + plato.precioConIGV().toFixed(2) +
        " | Neto local: S/ " + plato.gananciaNeta().toFixed(2);

    const acciones = document.createElement("div");
    acciones.className = "acciones-plato";
    acciones.appendChild(crearBoton("Editar", "boton-secundario", function () {
        abrirModalEditar(plato.id);
    }));
    acciones.appendChild(crearBoton("Eliminar", "boton-peligro", function () {
        eliminarPlato(plato.id);
    }));

    tarjeta.appendChild(imagen);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(texto);
    tarjeta.appendChild(parrafoPrecio);
    tarjeta.appendChild(detalle);
    tarjeta.appendChild(acciones);
    return tarjeta;
}

function mostrarMenu() {
    const contenedor = obtener("contenedorMenu");
    const texto = obtener("buscarPlato").value;
    const criterio = obtener("ordenarPlatos").value;

    const resultado = menu.ordenar(menu.buscarPorTexto(texto), criterio);

    contenedor.innerHTML = "";
    if (resultado.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "mensaje-vacio";
        vacio.textContent = "No se encontraron platos.";
        contenedor.appendChild(vacio);
    }
    for (let i = 0; i < resultado.length; i++) {
        contenedor.appendChild(crearTarjeta(resultado[i]));
    }

    mostrarEstadisticas();
    mostrarTablaVentas();
}

// ---------- CÁLCULOS ----------
function mostrarEstadisticas() {
    const masCaro = menu.platoMasCaro();
    obtener("statPlatos").textContent = menu.cantidad();
    obtener("statPromedio").textContent = "S/ " + menu.precioPromedio().toFixed(2);
    obtener("statMasCaro").textContent = masCaro ? masCaro.nombre : "-";
    obtener("statIngresos").textContent = "S/ " + menu.ingresosTotalesSemana().toFixed(2);
}

function crearCelda(etiqueta, contenido) {
    const celda = document.createElement(etiqueta);
    celda.textContent = contenido;
    return celda;
}

// Tabla generada desde el arreglo bidimensional de ventas
function mostrarTablaVentas() {
    const cuerpo = obtener("cuerpoVentas");
    const pie = obtener("pieVentas");
    const matriz = menu.matrizVentas();

    cuerpo.innerHTML = "";
    pie.innerHTML = "";

    for (let f = 0; f < matriz.length; f++) {
        const fila = document.createElement("tr");
        fila.appendChild(crearCelda("td", menu.platos[f].nombre));
        let sumaFila = 0;
        for (let c = 0; c < matriz[f].length; c++) {
            fila.appendChild(crearCelda("td", matriz[f][c]));
            sumaFila += matriz[f][c];
        }
        fila.appendChild(crearCelda("td", sumaFila));
        cuerpo.appendChild(fila);
    }

    const filaTotal = document.createElement("tr");
    filaTotal.appendChild(crearCelda("th", "Total del día"));
    const totales = menu.totalesPorDia();
    let granTotal = 0;
    for (let d = 0; d < totales.length; d++) {
        filaTotal.appendChild(crearCelda("th", totales[d]));
        granTotal += totales[d];
    }
    filaTotal.appendChild(crearCelda("th", granTotal));
    pie.appendChild(filaTotal);
}

// ---------- INICIO ----------
document.addEventListener("DOMContentLoaded", function () {
    if (!menu.cargar()) {
        menu.cargarIniciales();
    }

    obtener("buscarPlato").addEventListener("input", mostrarMenu);
    obtener("ordenarPlatos").addEventListener("change", mostrarMenu);
    obtener("btnRestaurar").addEventListener("click", function () {
        if (confirm("¿Restaurar el menú original? Se perderán tus cambios.")) {
            menu.cargarIniciales();
            obtener("buscarPlato").value = "";
            obtener("ordenarPlatos").value = "ninguno";
            mostrarMenu();
        }
    });

    mostrarMenu();
});
