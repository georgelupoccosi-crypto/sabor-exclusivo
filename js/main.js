var configSitio = {
    nombre: "Sabor Exclusivo",
    anio: new Date().getFullYear(),
    fuente: "Poppins"
};

function uno(selector) {
    return document.querySelector(selector);
}

function varios(selector) {
    return document.querySelectorAll(selector);
}

function inicializarMenuResponsive() {
    var header = uno("header");
    if (!header) {
        return;
    }

    if (uno(".menu-toggle")) {
        return;
    }

    var nav = header.querySelector("nav");
    if (!nav) {
        return;
    }

    var boton = document.createElement("button");
    boton.className = "menu-toggle";
    boton.setAttribute("aria-label", "Abrir menu");
    boton.setAttribute("aria-expanded", "false");
    boton.textContent = "☰";
    header.insertBefore(boton, nav);

    boton.addEventListener("click", function () {
        var abierto = nav.classList.toggle("menu-abierto");
        boton.setAttribute("aria-expanded", abierto ? "true" : "false");
        boton.textContent = abierto ? "✕" : "☰";
    });

    var enlaces = nav.querySelectorAll("a");
    for (var i = 0; i < enlaces.length; i++) {
        enlaces[i].addEventListener("click", function () {
            nav.classList.remove("menu-abierto");
            boton.setAttribute("aria-expanded", "false");
            boton.textContent = "☰";
        });
    }

    document.addEventListener("click", function (e) {
        if (!header.contains(e.target)) {
            nav.classList.remove("menu-abierto");
            boton.setAttribute("aria-expanded", "false");
            boton.textContent = "☰";
        }
    });
}

function abrirModal(id) {
    var modal = document.getElementById(id);
    if (!modal) {
        return;
    }
    modal.classList.add("modal-visible");
    document.body.style.overflow = "hidden";
}

function cerrarModal(id) {
    var modal = document.getElementById(id);
    if (!modal) {
        return;
    }
    modal.classList.remove("modal-visible");
    document.body.style.overflow = "";
}

function inicializarModales() {
    var enlacesModal = varios('a[href^="#modal"]');
    for (var i = 0; i < enlacesModal.length; i++) {
        enlacesModal[i].addEventListener("click", function (e) {
            e.preventDefault();
            var id = this.getAttribute("href").replace("#", "");
            abrirModal(id);
        });
    }

    var botonesCerrar = varios(".modal .cerrar");
    for (var j = 0; j < botonesCerrar.length; j++) {
        botonesCerrar[j].addEventListener("click", function (e) {
            e.preventDefault();
            var modal = this.closest(".modal");
            if (modal) {
                cerrarModal(modal.id);
            }
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            var abiertos = varios(".modal.modal-visible");
            for (var k = 0; k < abiertos.length; k++) {
                cerrarModal(abiertos[k].id);
            }
        }
    });
}

function cargarTipografiaExterna() {
    if (uno('link[data-tipografia="sabor"]')) {
        return;
    }

    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap";
    link.setAttribute("data-tipografia", "sabor");
    document.head.appendChild(link);

    if (document.fonts) {
        document.fonts.ready.then(function () {
            var disponible = document.fonts.check('16px "' + configSitio.fuente + '"');
            if (disponible) {
                console.log("Tipografia " + configSitio.fuente + " cargada");
            } else {
                console.log("Tipografia " + configSitio.fuente + " no disponible");
            }
        });
    }
}

function aplicarLazyLoading() {
    var imagenes = varios("img");
    for (var i = 0; i < imagenes.length; i++) {
        var visibleAlInicio = imagenes[i].closest("header, .hero");
        if (!imagenes[i].hasAttribute("loading") && !visibleAlInicio) {
            imagenes[i].setAttribute("loading", "lazy");
        }
    }
}

function inicializarGaleria() {
    var imagenes = varios(".contenedor-categorias .card img");
    for (var i = 0; i < imagenes.length; i++) {
        imagenes[i].style.cursor = "pointer";
        imagenes[i].addEventListener("click", function () {
            mostrarImagenGrande(this.src, this.alt);
        });
    }
}

function mostrarImagenGrande(src, alt) {
    var overlay = document.getElementById("overlayImagen");

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "overlayImagen";
        overlay.className = "overlay-imagen";

        var cerrar = document.createElement("button");
        cerrar.className = "cerrar-overlay";
        cerrar.setAttribute("aria-label", "Cerrar");
        cerrar.textContent = "✕";

        var imagen = document.createElement("img");
        imagen.src = "";
        imagen.alt = "";

        overlay.appendChild(cerrar);
        overlay.appendChild(imagen);
        document.body.appendChild(overlay);

        cerrar.addEventListener("click", function () {
            overlay.classList.remove("overlay-visible");
            document.body.style.overflow = "";
        });

        overlay.addEventListener("click", function (e) {
            if (e.target === overlay) {
                overlay.classList.remove("overlay-visible");
                document.body.style.overflow = "";
            }
        });
    }

    var img = overlay.querySelector("img");
    img.src = src;
    img.alt = alt;

    overlay.classList.add("overlay-visible");
    document.body.style.overflow = "hidden";
}

function inicializarVideos() {
    var videos = varios("video");
    for (var i = 0; i < videos.length; i++) {
        videos[i].setAttribute("controls", "controls");
        videos[i].setAttribute("preload", "metadata");
    }
    if (videos.length > 0) {
        console.log("Videos en esta pagina: " + videos.length);
    }
}

function inicializarIconos() {
    var iconos = varios(".redes-sociales a");
    for (var i = 0; i < iconos.length; i++) {
        var etiqueta = iconos[i].getAttribute("aria-label");
        if (etiqueta) {
            iconos[i].setAttribute("title", etiqueta);
        }
    }
}

function actualizarAnioFooter() {
    var copys = varios(".copyright");
    for (var i = 0; i < copys.length; i++) {
        if (copys[i].textContent.indexOf("2026") !== -1) {
            copys[i].textContent = copys[i].textContent.replace("2026", configSitio.anio);
        }
    }
}

function marcarEnlaceActivo() {
    var ruta = window.location.pathname.split("/").pop();
    if (!ruta) {
        ruta = "index.html";
    }

    var enlaces = varios("nav ul li a");
    for (var i = 0; i < enlaces.length; i++) {
        if (enlaces[i].getAttribute("href") === ruta) {
            enlaces[i].classList.add("activo");
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    inicializarMenuResponsive();
    inicializarModales();
    cargarTipografiaExterna();
    aplicarLazyLoading();
    inicializarGaleria();
    inicializarVideos();
    inicializarIconos();
    actualizarAnioFooter();
    marcarEnlaceActivo();
});