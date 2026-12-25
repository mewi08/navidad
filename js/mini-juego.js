const linea = document.getElementById("linea-lluvia");
const barra = document.getElementById("barra");
const contador = document.getElementById("contador");
const vidasEl = document.getElementById("vidas");

const ICONO = "🎁";
const OBSTACULOS = ["🪨", "💣"];
const TOTAL_REGALOS = 15;
const VIDAS_INICIALES = 3;
const INTERVALO_MS = 1200;

let puntaje = 0;
let vidas = VIDAS_INICIALES;
let regalosCreados = 0;
let objetos = [];
let juegoTerminado = false;
let generador = null;

function actualizarVidas() {
  vidasEl.textContent = "❤️".repeat(vidas) + "🤍".repeat(VIDAS_INICIALES - vidas);
}

class ObjetoCaida {
  constructor(esObstaculo = false) {
    this.esObstaculo = esObstaculo;
    this.el = document.createElement("div");

    this.el.textContent = esObstaculo
      ? OBSTACULOS[Math.floor(Math.random() * OBSTACULOS.length)]
      : ICONO;

    this.el.style.position = "absolute";
    this.el.style.fontSize = "35px";
    this.el.style.userSelect = "none";
    linea.appendChild(this.el);

    const maxAncho = linea.clientWidth - 40;
    this.x = Math.random() * maxAncho;
    this.y = -40;
    this.velocidad = Math.random() * 1.5 + 3;
    this.activo = true;

    this.dibujar();
  }

  dibujar() {
    this.el.style.transform = `translate(${this.x}px, ${this.y}px)`;
  }

  actualizar(rectBarra) {
    if (!this.activo || juegoTerminado) return;

    this.y += this.velocidad;
    this.dibujar();

    const rectObjeto = this.el.getBoundingClientRect();

    const choco =
      rectObjeto.bottom >= rectBarra.top &&
      rectObjeto.top <= rectBarra.bottom &&
      rectObjeto.right >= rectBarra.left &&
      rectObjeto.left <= rectBarra.right;

    if (choco) {
      this.eliminar();

      if (this.esObstaculo) {
        vidas--;
        actualizarVidas();

        if (vidas <= 0) {
          finalizarJuego(true);
        }
      } else {
        puntaje++;
        contador.textContent = `Puntaje: ${puntaje} / ${TOTAL_REGALOS}`;
      }
      return;
    }

    if (this.y > linea.clientHeight) {
      this.eliminar();
    }
  }

  eliminar() {
    this.activo = false;
    this.el.remove();
  }
}

function iniciarGenerador() {
  clearInterval(generador);

  generador = setInterval(() => {
    if (juegoTerminado || regalosCreados >= TOTAL_REGALOS) {
      clearInterval(generador);
      return;
    }

    const lanzarObstaculo = Math.random() < 0.35;

    if (lanzarObstaculo) {
      objetos.push(new ObjetoCaida(true));
    } else {
      objetos.push(new ObjetoCaida(false));
      regalosCreados++;
    }
  }, INTERVALO_MS);
}

function animar() {
  if (juegoTerminado) return;

  const rectBarra = barra.getBoundingClientRect();
  objetos = objetos.filter((o) => o.activo);
  objetos.forEach((obj) => obj.actualizar(rectBarra));

  if (regalosCreados === TOTAL_REGALOS && objetos.length === 0) {
    finalizarJuego(false);
    return;
  }

  requestAnimationFrame(animar);
}

function finalizarJuego(sinVidas = false) {
  if (juegoTerminado) return;
  juegoTerminado = true;
  clearInterval(generador);

  const modalElemento = document.getElementById("modalFin");
  const modal = bootstrap.Modal.getOrCreateInstance(modalElemento);

  const titulo = document.getElementById("modalTitulo");
  const mensaje = document.getElementById("modalMensaje");
  const btnReintentar = document.getElementById("btnReintentar");
  const btnContinuar = document.getElementById("btnContinuar");

  if (sinVidas) {
    titulo.textContent = "¡Te quedaste sin vidas!";
    mensaje.textContent = `Los obstáculos te quitaron las 3 vidas. Atrapaste ${puntaje} de ${TOTAL_REGALOS} regalos.`;
    btnContinuar.classList.add("d-none");
  } else if (puntaje === TOTAL_REGALOS) {
    titulo.textContent = "¡Felicidades!";
    mensaje.textContent = `Atrapaste todos los regalos (${puntaje} de ${TOTAL_REGALOS}). Ya puedes abrir tu premio.`;
    btnContinuar.classList.remove("d-none");
  } else {
    titulo.textContent = "¡Juego terminado!";
    mensaje.textContent = `Atrapaste ${puntaje} de ${TOTAL_REGALOS} regalos. ¡Inténtalo de nuevo para desbloquear tu premio!`;
    btnContinuar.classList.add("d-none");
  }

  btnReintentar.onclick = () => {
    modal.hide();
    reiniciarPartida();
  };

  modal.show();
}

function reiniciarPartida() {
  puntaje = 0;
  vidas = VIDAS_INICIALES;
  regalosCreados = 0;
  objetos = [];
  juegoTerminado = false;

  contador.textContent = `Puntaje: 0 / ${TOTAL_REGALOS}`;
  actualizarVidas();
  linea.innerHTML = "";

  iniciarGenerador();
  animar();
}

actualizarVidas();
iniciarGenerador();
animar();

document.addEventListener("mousemove", (e) => {
  let x = e.clientX - barra.offsetWidth / 2;
  x = Math.max(0, Math.min(x, window.innerWidth - barra.offsetWidth));
  barra.style.transform = `translateX(${x}px)`;
});
