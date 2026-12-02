const pantallaInicio = document.getElementById("pantallaInicio");
const pantallaJuego = document.getElementById("pantallaJuego");
const pantallaInvitacion = document.getElementById("pantallaInvitacion");
const btnJugar = document.getElementById("btnJugar");
const areaJuego = document.getElementById("areaJuego");
const bebe = document.getElementById("bebe");
const textoPuntos = document.getElementById("puntos");
const barraProgreso = document.getElementById("barraProgreso");

const PUNTOS_PARA_GANAR = 15;
const objetosPosibles = ["⭐", "🍼", "🧸", "💙", "⭐"];

let puntos = 0;
let intervaloCaida = null;
let intervaloCrear = null;

btnJugar.addEventListener("click", function () {
  pantallaInicio.classList.add("oculta");
  pantallaJuego.classList.remove("oculta");
  iniciarJuego();
});

// Mover al bebé con el dedo o el mouse
areaJuego.addEventListener("pointermove", function (evento) {
  const rect = areaJuego.getBoundingClientRect();
  let x = evento.clientX - rect.left - bebe.offsetWidth / 2;

  if (x < 0) x = 0;
  if (x > rect.width - bebe.offsetWidth) x = rect.width - bebe.offsetWidth;

  bebe.style.left = x + "px";
});

function actualizarMarcador() {
  textoPuntos.textContent = puntos;
  barraProgreso.style.width = (puntos / PUNTOS_PARA_GANAR) * 100 + "%";
}

function iniciarJuego() {
  puntos = 0;
  actualizarMarcador();

  intervaloCrear = setInterval(crearObjeto, 800);
  intervaloCaida = setInterval(moverObjetos, 30);
}

function crearObjeto() {
  const objeto = document.createElement("div");
  objeto.classList.add("objeto");
  objeto.textContent = objetosPosibles[Math.floor(Math.random() * objetosPosibles.length)];

  const maxIzquierda = areaJuego.clientWidth - 40;
  objeto.style.left = Math.floor(Math.random() * maxIzquierda) + "px";
  objeto.style.top = "0px";

  areaJuego.appendChild(objeto);
}

function moverObjetos() {
  const objetos = document.querySelectorAll(".objeto");
  const cajaBebe = bebe.getBoundingClientRect();

  objetos.forEach(function (objeto) {
    const nuevaPosicion = objeto.offsetTop + 5;
    objeto.style.top = nuevaPosicion + "px";

    const cajaObjeto = objeto.getBoundingClientRect();

    const choca =
      cajaObjeto.bottom > cajaBebe.top &&
      cajaObjeto.top < cajaBebe.bottom &&
      cajaObjeto.right > cajaBebe.left &&
      cajaObjeto.left < cajaBebe.right;

    if (choca) {
      objeto.remove();
      puntos++;
      actualizarMarcador();
      bebeFeliz();

      if (puntos >= PUNTOS_PARA_GANAR) {
        ganar();
      }
    } else if (nuevaPosicion > areaJuego.clientHeight) {
      objeto.remove();
    }
  });
}

// El bebé "salta" un momento cuando atrapa algo
function bebeFeliz() {
  bebe.classList.add("feliz");
  setTimeout(function () {
    bebe.classList.remove("feliz");
  }, 150);
}

function ganar() {
  clearInterval(intervaloCrear);
  clearInterval(intervaloCaida);

  pantallaJuego.classList.add("oculta");
  pantallaInvitacion.classList.remove("oculta");

  lanzarConfeti();
}

function lanzarConfeti() {
  const figuras = ["🎉", "⭐", "💙", "✨", "🎈", "🧸"];

  for (let i = 0; i < 40; i++) {
    const confeti = document.createElement("div");
    confeti.classList.add("confeti");
    confeti.textContent = figuras[Math.floor(Math.random() * figuras.length)];
    confeti.style.left = Math.random() * 100 + "vw";
    confeti.style.animationDuration = 2 + Math.random() * 3 + "s";
    confeti.style.animationDelay = Math.random() * 1.5 + "s";

    document.body.appendChild(confeti);

    // Quitarlo cuando termine de caer
    setTimeout(function () {
      confeti.remove();
    }, 6000);
  }
}