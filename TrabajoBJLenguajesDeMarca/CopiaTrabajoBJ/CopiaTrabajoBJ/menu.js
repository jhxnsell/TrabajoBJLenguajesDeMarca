function mostrarSeccion(seccion) {
    document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
    document.getElementById(seccion).style.display = "block";
}
function salirDelJuego() {
    alert("Saliendo del juego...");
    if (document.fullscreenElement) {
        document.exitFullscreen().then(() => {
            window.location.href = "blackjack.html"; // Redirige al menú principal
        }).catch(err => console.error("Error al salir de pantalla completa:", err));
    } else {
        window.location.href = "inicio.html"; // Redirige si no está en pantalla completa
    }
}
function irAJuego() {
    const nombre = document.getElementById("nombreJugador").value.trim();

      if (nombre === "") {
        alert("Por favor, introduce tu nombre antes de jugar.");
        return;
      }

      // Guardar el nombre en localStorage
      localStorage.setItem("nombreJugador", nombre);

    // Redirigir a la página del juego
    window.location.href = "blackjack.html";
}
function irAInstrucciones() {
    setTimeout(() => { 
        let seccion = document.getElementById("instrucciones");

        if (seccion) {
            seccion.scrollIntoView({ behavior: "smooth", block: "start" });
            console.log("Desplazamiento exitoso a instrucciones.");
        } else {
            console.error("No se encontró la sección de instrucciones.");
        }
    }, 100); 
}
function salirDelJuego() {
    alert("Gracias por jugar. ¡Hasta la próxima!");
    window.location.href = "inicio.html";
}
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        window.location.href = "inicio.html"; 
    }
});
window.onload = function () {
  const params = new URLSearchParams(window.location.search);
  const seccion = params.get('seccion');
  if (seccion) {
    mostrarSeccion(seccion);
  }
};

