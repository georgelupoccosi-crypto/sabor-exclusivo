// ============================================================
// CLASES Y ESTRUCTURA DE DATOS - Sabor Exclusivo
// Clase Plato (objeto) y clase MenuRestaurante (colección de platos)
// con operaciones: insertar, buscar, editar, eliminar, mostrar y ordenar.
// Los datos se guardan en localStorage para que no se pierdan al recargar.
// ============================================================

const IGV = 0.18;
const COMISION = 0.10;
const DIAS_SEMANA = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];
const CLAVE_MENU = "saborExclusivo_menu";

class Plato {
    constructor(id, nombre, descripcion, precio, imagen, ventas) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = Number(precio);
        this.imagen = imagen;
        // Arreglo unidimensional: unidades vendidas de Lunes a Domingo
        this.ventas = ventas || [0, 0, 0, 0, 0, 0, 0];
    }

    precioConIGV() {
        return this.precio * (1 + IGV);
    }

    comisionPlataforma() {
        return this.precio * COMISION;
    }

    gananciaNeta() {
        return this.precio - this.comisionPlataforma();
    }

    unidadesVendidas() {
        let total = 0;
        for (let i = 0; i < this.ventas.length; i++) {
            total += this.ventas[i];
        }
        return total;
    }

    ingresosSemana() {
        return this.unidadesVendidas() * this.precio;
    }

    etiquetaPrecio() {
        return "S/ " + this.precio.toFixed(2);
    }
}

class MenuRestaurante {
    constructor() {
        this.platos = [];
        this.siguienteId = 1;
    }

    // ---------- INSERTAR ----------
    agregar(nombre, descripcion, precio, imagen) {
        const plato = new Plato(this.siguienteId, nombre, descripcion, precio, imagen);
        this.siguienteId++;
        this.platos.push(plato);
        this.guardar();
        return plato;
    }

    // ---------- BUSCAR ----------
    buscarPorId(id) {
        return this.platos.find(function (p) { return p.id === id; });
    }

    buscarPorTexto(texto) {
        const t = texto.trim().toLowerCase();
        if (t === "") {
            return this.platos.slice();
        }
        return this.platos.filter(function (p) {
            return p.nombre.toLowerCase().includes(t) || p.descripcion.toLowerCase().includes(t);
        });
    }

    // ---------- EDITAR ----------
    editar(id, nombre, descripcion, precio, imagen) {
        const plato = this.buscarPorId(id);
        if (!plato) {
            return false;
        }
        plato.nombre = nombre;
        plato.descripcion = descripcion;
        plato.precio = Number(precio);
        if (imagen) {
            plato.imagen = imagen;
        }
        this.guardar();
        return true;
    }

    // ---------- ELIMINAR ----------
    eliminar(id) {
        const indice = this.platos.findIndex(function (p) { return p.id === id; });
        if (indice === -1) {
            return false;
        }
        this.platos.splice(indice, 1);
        this.guardar();
        return true;
    }

    // ---------- ORDENAR ----------
    ordenar(lista, criterio) {
        const copia = lista.slice();
        switch (criterio) {
            case "nombre-asc":
                copia.sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
                break;
            case "nombre-desc":
                copia.sort(function (a, b) { return b.nombre.localeCompare(a.nombre); });
                break;
            case "precio-asc":
                copia.sort(function (a, b) { return a.precio - b.precio; });
                break;
            case "precio-desc":
                copia.sort(function (a, b) { return b.precio - a.precio; });
                break;
            default:
                break;
        }
        return copia;
    }

    // ---------- CÁLCULOS ----------
    cantidad() {
        return this.platos.length;
    }

    precioPromedio() {
        if (this.platos.length === 0) {
            return 0;
        }
        let suma = 0;
        for (let i = 0; i < this.platos.length; i++) {
            suma += this.platos[i].precio;
        }
        return suma / this.platos.length;
    }

    platoMasCaro() {
        if (this.platos.length === 0) {
            return null;
        }
        let mayor = this.platos[0];
        for (let i = 1; i < this.platos.length; i++) {
            if (this.platos[i].precio > mayor.precio) {
                mayor = this.platos[i];
            }
        }
        return mayor;
    }

    // Arreglo bidimensional: filas = platos, columnas = días de la semana
    matrizVentas() {
        const matriz = [];
        for (let i = 0; i < this.platos.length; i++) {
            matriz.push(this.platos[i].ventas.slice());
        }
        return matriz;
    }

    totalesPorDia() {
        const matriz = this.matrizVentas();
        const totales = [0, 0, 0, 0, 0, 0, 0];
        for (let f = 0; f < matriz.length; f++) {
            for (let c = 0; c < 7; c++) {
                totales[c] += matriz[f][c];
            }
        }
        return totales;
    }

    ingresosTotalesSemana() {
        let total = 0;
        for (let i = 0; i < this.platos.length; i++) {
            total += this.platos[i].ingresosSemana();
        }
        return total;
    }

    // ---------- PERSISTENCIA ----------
    guardar() {
        try {
            localStorage.setItem(CLAVE_MENU, JSON.stringify({
                siguienteId: this.siguienteId,
                platos: this.platos
            }));
            return true;
        } catch (error) {
            return false;
        }
    }

    cargar() {
        try {
            const crudo = localStorage.getItem(CLAVE_MENU);
            if (!crudo) {
                return false;
            }
            const datos = JSON.parse(crudo);
            this.siguienteId = datos.siguienteId;
            this.platos = datos.platos.map(function (d) {
                return new Plato(d.id, d.nombre, d.descripcion, d.precio, d.imagen, d.ventas);
            });
            return true;
        } catch (error) {
            return false;
        }
    }

    cargarIniciales() {
        this.platos = [];
        this.siguienteId = 1;
        const base = [
            ["Carne a la piedra", "Especialidad de la casa con guarnición.", 68, "img/carne a la piedra.jpg", [5, 4, 6, 7, 12, 18, 15]],
            ["Fondue de queso", "Entrada ideal para compartir.", 42, "img/queso.jpg", [3, 2, 4, 5, 9, 11, 8]],
            ["Lomo saltado", "Plato criollo con papas fritas y arroz.", 38, "img/lomo saltado.jpg", [8, 7, 9, 10, 14, 20, 16]]
        ];
        for (let i = 0; i < base.length; i++) {
            const p = this.agregar(base[i][0], base[i][1], base[i][2], base[i][3]);
            p.ventas = base[i][4];
        }
        this.guardar();
    }
}
