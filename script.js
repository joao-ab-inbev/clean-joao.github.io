function getTarget9AM() {
  const target = new Date();
  target.setHours(9, 0, 0, 0);
  return target;
}

function pad(n) {
  return String(n).padStart(2, "0");
}

function updateTimer() {
  const now = new Date();
  const target = getTarget9AM();
  const diffMs = Math.abs(now - target);

  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

updateTimer();
setInterval(updateTimer, 1000);

(function initCoffeeRain() {
  const canvas = document.getElementById("coffee-canvas");
  const ctx = canvas.getContext("2d");
  const cups = [];
  const count = 28;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createCup() {
    const size = 18 + Math.random() * 22;
    return {
      x: Math.random() * canvas.width,
      y: -size - Math.random() * canvas.height,
      size,
      speed: 0.6 + Math.random() * 1.4,
      drift: (Math.random() - 0.5) * 0.4,
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.02,
      opacity: 0.15 + Math.random() * 0.35,
    };
  }

  function drawCup(cup) {
    const s = cup.size;
    ctx.save();
    ctx.translate(cup.x, cup.y);
    ctx.rotate(cup.rotation);
    ctx.globalAlpha = cup.opacity;

    const bodyW = s * 0.9;
    const bodyH = s * 0.75;
    const rimY = -bodyH * 0.55;

    ctx.fillStyle = "#f5e6d3";
    ctx.beginPath();
    ctx.roundRect(-bodyW / 2, rimY, bodyW, bodyH, [0, 0, s * 0.15, s * 0.15]);
    ctx.fill();

    ctx.fillStyle = "#5c3d2e";
    ctx.beginPath();
    ctx.ellipse(0, rimY + s * 0.08, bodyW * 0.42, s * 0.1, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#c4a574";
    ctx.lineWidth = s * 0.08;
    ctx.beginPath();
    ctx.arc(bodyW / 2 + s * 0.12, rimY + bodyH * 0.35, s * 0.22, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();

    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const cup of cups) {
      cup.y += cup.speed;
      cup.x += cup.drift;
      cup.rotation += cup.spin;
      drawCup(cup);

      if (cup.y - cup.size > canvas.height) {
        Object.assign(cup, createCup());
        cup.y = -cup.size;
      }
    }

    requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < count; i++) {
    const cup = createCup();
    cup.y = Math.random() * canvas.height;
    cups.push(cup);
  }

  requestAnimationFrame(tick);
})();
