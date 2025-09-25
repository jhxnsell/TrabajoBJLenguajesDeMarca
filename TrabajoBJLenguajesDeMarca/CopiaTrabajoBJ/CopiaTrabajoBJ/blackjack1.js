let baraja = [];
let jugadorCartas = [];
let crupierCartas = [];
let jugando = true;

// Palos
const palos = ["C", "D", "H", "S"]; // Tréboles, Diamantes, Corazones, Espadas

// Obtener elementos del DOM
const info = document.getElementById("info");
const resetButton = document.getElementById("reset");

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
canvas.width = 600;
canvas.height = 400;

// Función para generar una baraja con nombres de cartas
function crearBaraja() {
    baraja = [];
    for (let valor = 1; valor <= 11; valor++) { 
        for (let palo of palos) {
            baraja.push(`${valor}${palo}`);
        }
    }
    baraja = baraja.sort(() => Math.random() - 0.5); // Mezclar
}
function pedirCarta() {
    return baraja.pop();
}
// Obtener el valor de una carta
function obtenerValorCarta(carta) {
    let valor = parseInt(carta.slice(0, -1)); // Extraer solo número 
    return valor > 10 ? 10 : valor; // J, Q, K Valen 10
}

// Calcular los puntos con lógica de As (1 u 11)
function calcularPuntos(cartas) {
    let valores = cartas.map(obtenerValorCarta);
    let total = valores.reduce((acc, val) => acc + val, 0);
    let ases = valores.filter(val => val === 1).length;

    // Si hay Ases, ajustamos su valor de 1 a 11 cuando sea conveniente
    while (ases > 0 && total + 10 <= 21) {
        total += 10;
        ases--;
    }

    return total;
}

// Actualizar el canvas y mostrar las cartas
function actualizarCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";

    // Cartas del jugador
    ctx.fillText("Jugador: " + calcularPuntos(jugadorCartas) + " puntos", 20, 50);
    for (let i = 0; i < jugadorCartas.length; i++) {
        let img = new Image();
        img.src = `../CopiaTrabajoBJ/cartas/${jugadorCartas[i]}.svg`;
        img.onload = () => ctx.drawImage(img, 20 + i * 50, 70, 50, 75);
    }

    // Cartas del crupier
    ctx.fillText("Crupier: " + (jugando ? "?" : calcularPuntos(crupierCartas)) + " puntos", 20, 200);
    for (let i = 0; i < crupierCartas.length; i++) {
        let img = new Image();
        img.src = `../CopiaTrabajoBJ/cartas/${crupierCartas[i]}.svg`;
        if (jugando && i > 0) img.src = "CopiaTabajoBJ/cartas/back.jpg"; // Oculta la segunda carta del crupier
        img.onload = () => ctx.drawImage(img, 20 + i * 50, 220, 50, 75);
    }
}
function pedir() {
    if (!jugando) return;

    jugadorCartas.push(pedirCarta());
    let puntos = calcularPuntos(jugadorCartas);

    if (puntos > 21) {
        info.innerText = "¡Te pasaste de 21! Pierdes.";
        jugando = false;
        resetButton.style.visibility = "visible";
    }

    actualizarCanvas();
}
function plantarse() {
    if (!jugando) return;
    // Turno del crupier
    while (calcularPuntos(crupierCartas) < 17) {
        crupierCartas.push(pedirCarta());
    }

    // Determinar el ganador
    let puntosJugador = calcularPuntos(jugadorCartas);
    let puntosCrupier = calcularPuntos(crupierCartas);
    let victoria = false;

    estadisticas.partidasTotales++;
    estadisticas.cartasTotales += jugadorCartas.length;

    if (puntosCrupier > 21 || puntosJugador > puntosCrupier) {
        info.innerText = "¡Ganaste!";
        victoria = true;
        estadisticas.victorias++;
    } else if (puntosJugador === puntosCrupier) {
        info.innerText = "Empate.";
    } else {
        info.innerText = "Perdiste contra el crupier.";
    }
    localStorage.setItem("estadisticas_" + nombreJugador, JSON.stringify(estadisticas));
    actualizarEstadisticasVista();

    jugando = false;
    resetButton.style.visibility = "visible";
    actualizarCanvas();
}
// Estadísticas del jugador
let nombreJugador = localStorage.getItem("nombreJugador") || "Desconocido";
// Cargar estadísticas desde localStorage o inicializarlas
let estadisticas = JSON.parse(localStorage.getItem("estadisticas_" + nombreJugador)) || {
  victorias: 0,
  partidasTotales: 0,
  cartasTotales: 0
};

function actualizarEstadisticasVista() {
  document.getElementById("nombre").textContent = nombreJugador;
  document.getElementById("partidas").textContent = estadisticas.partidasTotales;
  document.getElementById("victorias").textContent = estadisticas.victorias;
  document.getElementById("cartas").textContent = estadisticas.cartasTotales;
  actualizarXML(); // Guardar estadísticas en XML
}

// Reiniciar el juego
function jugardenuevo() {
    crearBaraja();
    jugadorCartas = [pedirCarta(), pedirCarta()];
    crupierCartas = [pedirCarta(), pedirCarta()];
    
    info.innerText = "";
    jugando = true;
    resetButton.style.visibility = "hidden";

    actualizarCanvas();
    actualizarEstadisticasVista();
}
window.onload = function () {
  jugardenuevo();
  actualizarEstadisticasVista(); // Actualiza el panel de estadísticas desde el principio
};
function actualizarXML() {
  let xmlString = localStorage.getItem("estadisticasXML");
  let xmlDoc;
  const parser = new DOMParser();

  if (xmlString) {
    xmlDoc = parser.parseFromString(xmlString, "text/xml");
  } else {
    xmlDoc = document.implementation.createDocument(null, "jugadores", null);
  }

  let jugadores = xmlDoc.getElementsByTagName("jugador");
  let jugador = Array.from(jugadores).find(j => j.getAttribute("nombre") === nombreJugador);

  if (!jugador) {
    jugador = xmlDoc.createElement("jugador");
    jugador.setAttribute("nombre", nombreJugador);
    xmlDoc.documentElement.appendChild(jugador);
  }

  jugador.setAttribute("victorias", estadisticas.victorias);
  jugador.setAttribute("partidas", estadisticas.partidasTotales);
  jugador.setAttribute("cartas", estadisticas.cartasTotales);

  const serializer = new XMLSerializer();
  localStorage.setItem("estadisticasXML", serializer.serializeToString(xmlDoc));
}

// Iniciar el juego
jugardenuevo();


