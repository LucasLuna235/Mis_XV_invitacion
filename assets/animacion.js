
// ANIMACION AUTOMATICA

window.addEventListener("load", () => {

    setTimeout(() => {
        document.getElementById("sobre")
            .classList.add("abierto");
    }, 1200);

    setTimeout(() => {
        document.getElementById("invitacion")
            .classList.add("visible");
    }, 2200);

});

// ABRIR INVITACION

function abrirInvitacion() {

    document.getElementById("detalles")
        .classList.add("mostrar");

}

// CERRAR INVITACION

function cerrarInvitacion() {

    document.getElementById("detalles")
        .classList.remove("mostrar");

}
