const canvas = document.getElementById("nieve");
const ctx = canvas.getContext("2d");

let copos = [];
const CANTIDAD_COPOS = 200;

function ajustarCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

class Copo {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;

    this.radio = Math.random() * 3 + 1;
    this.velocidad = Math.random() * 1 + 0.5;

    this.viento = Math.random() * 0.5 - 0.25;
    this.opacidad = Math.random() * 0.5 + 0.3;
  }

  dibujar() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radio, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${this.opacidad})`;
    ctx.fill();
  }

  actualizar() {
    this.y += this.velocidad;
    this.x += this.viento;

    if (this.y > canvas.height) {
      this.y = -5;
      this.x = Math.random() * canvas.width;
    }

    if (this.x > canvas.width) this.x = 0;

    if (this.x < 0) this.x = canvas.width;

    this.dibujar();
  }
}

function iniciarNieve() {
  copos = [];

  for (let i = 0; i < CANTIDAD_COPOS; i++) {
    copos.push(new Copo());
  }
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  copos.forEach((copo) => copo.actualizar());

  requestAnimationFrame(animar);
}

window.addEventListener("resize", () => {
  ajustarCanvas();
});

ajustarCanvas();
iniciarNieve();
animar();