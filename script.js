/* 🔐 UNLOCK */
let attempts = 0;

function unlock() {
  const pass = document.getElementById("password").value;

  if (pass === "babi123") {
    document.getElementById("login").style.display = "none";
    document.getElementById("hub").classList.remove("hidden");
  } else {
    attempts++;
    document.getElementById("msg").innerHTML = "Wrong 💔";

    if (attempts >= 2) {
      document.getElementById("hint").innerHTML = "Hint: babi + 123 💜";
    }
  }
}

/* 🎮 SHOW PANEL */
function show(type) {
  document.getElementById("panel").classList.remove("hidden");

  document.getElementById("cinemaBox").classList.add("hidden");
  document.getElementById("wheelBox").classList.add("hidden");
  document.getElementById("scratchBox").classList.add("hidden");

  if (type === "cinema") {
    document.getElementById("cinemaBox").classList.remove("hidden");
    playIntro();
  }

  if (type === "wheel") {
    document.getElementById("wheelBox").classList.remove("hidden");
  }

  if (type === "scratch") {
    document.getElementById("scratchBox").classList.remove("hidden");
    initScratch();
  }

  if (type === "end") {
    fireworks();
  }
}

/* ❌ CLOSE */
function closePanel() {
  document.getElementById("panel").classList.add("hidden");
}

/* 🎬 CINEMATIC INTRO */
function playIntro() {
  const canvas = document.getElementById("cinema");
  const ctx = canvas.getContext("2d");

  canvas.width = 300;
  canvas.height = 150;

  let text = "Welcome Babi 💜💙";
  let i = 0;

  function draw() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.fillText(text.substring(0, i), 20, 80);

    i++;
    if (i <= text.length) requestAnimationFrame(draw);
  }

  draw();
}

/* 🎡 WHEEL */
let deg = 0;

function spinWheel() {
  const wheel = document.getElementById("wheel");

  deg += 1800 + Math.random() * 360;
  wheel.style.transform = `rotate(${deg}deg)`;

  const prizes = ["💜 Hug","💙 Love","💜 Date","💙 Kiss","💜 Forever"];

  setTimeout(() => {
    document.getElementById("wheelResult").innerHTML =
      prizes[Math.floor(Math.random() * prizes.length)];
  }, 4000);
}

/* 🎟️ SCRATCH */
function initScratch() {
  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = 250;
  canvas.height = 150;

  ctx.fillStyle = "#8a2be2";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let drawing = false;

  canvas.onmousedown = () => drawing = true;
  canvas.onmouseup = () => drawing = false;

  canvas.onmousemove = (e) => {
    if (!drawing) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.clearRect(x, y, 20, 20);
  };
}

/* 🎆 FIREWORKS */
function fireworks() {
  document.body.innerHTML = `
    <canvas id="fw"></canvas>
    <h1 style="position:absolute;top:40%;width:100%;text-align:center;color:white;">
      💜 I LOVE YOU BABI 💙
    </h1>
  `;

  const canvas = document.getElementById("fw");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];

  function Particle() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.vx = Math.random() * 4 - 2;
    this.vy = Math.random() * -5 - 2;
  }

  function update() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    particles.push(new Particle());

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      ctx.fillStyle = "white";
      ctx.fillRect(p.x, p.y, 2, 2);

      if (p.y < 0) particles.splice(i, 1);
    });

    requestAnimationFrame(update);
  }

  update();
}
