let audioCtx = null;
let masterGain = null;
let isPlaying = false;

function initAmbientAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  masterGain.connect(audioCtx.destination);

  const freqs = [55, 82.41, 110, 164.81];
  freqs.forEach((f, idx) => {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(f, audioCtx.currentTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(260, audioCtx.currentTime);

    osc.connect(filter);
    filter.connect(masterGain);
    osc.start();
  });
  isPlaying = true;
}

const audioToggle = document.getElementById('audio-toggle');
const audioLabel = document.getElementById('audio-label');
const eqBars = document.getElementById('eq-bars');

if (audioToggle) {
  audioToggle.addEventListener('click', () => {
    if (!audioCtx) {
      initAmbientAudio();
      return;
    }
    if (isPlaying) {
      masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.2);
      audioLabel.textContent = 'AMBIENT: OFF';
      eqBars.classList.add('paused');
      isPlaying = false;
    } else {
      masterGain.gain.setTargetAtTime(0.08, audioCtx.currentTime, 0.2);
      audioLabel.textContent = 'AMBIENT: ON';
      eqBars.classList.remove('paused');
      isPlaying = true;
    }
  });
}

const enterScreen = document.getElementById('enter-screen');
if (enterScreen) {
  enterScreen.addEventListener('click', () => {
    enterScreen.classList.add('hidden');
    initAmbientAudio();
  });
}

const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
const eyeContainer = document.getElementById('eye-container');
const pupil = document.getElementById('pupil');
const card = document.getElementById('card');
const bgScene = document.getElementById('bg-scene');

const trailParticles = [];

document.addEventListener('mousemove', (e) => {
  const { clientX, clientY } = e;
  const winW = window.innerWidth;
  const winH = window.innerHeight;

  if (cursor && cursorRing) {
    cursor.style.left = `${clientX}px`;
    cursor.style.top = `${clientY}px`;
    cursorRing.style.left = `${clientX}px`;
    cursorRing.style.top = `${clientY}px`;
  }

  if (Math.random() > 0.35) {
    trailParticles.push({
      x: clientX,
      y: clientY,
      r: Math.random() * 1.8 + 0.5,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2 + 0.4,
      alpha: 0.9
    });
  }

  if (eyeContainer && pupil) {
    const rect = eyeContainer.getBoundingClientRect();
    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;
    const angle = Math.atan2(clientY - eyeCenterY, clientX - eyeCenterX);
    const distance = Math.min(13, Math.hypot(clientX - eyeCenterX, clientY - eyeCenterY) / 16);

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance * 0.52;
    pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
  }

  if (card) {
    const cardRect = card.getBoundingClientRect();
    const relX = ((clientX - cardRect.left) / cardRect.width) * 100;
    const relY = ((clientY - cardRect.top) / cardRect.height) * 100;
    card.style.setProperty('--mx', `${relX}%`);
    card.style.setProperty('--my', `${relY}%`);

    const normX = (clientX / winW - 0.5) * 2;
    const normY = (clientY / winH - 0.5) * 2;
    card.style.transform = `rotateY(${normX * 6}deg) rotateX(${-normY * 6}deg)`;

    if (bgScene) {
      bgScene.style.transform = `translate(${-normX * 14}px, ${-normY * 14}px) scale(1.05)`;
    }
  }
});

const phrases = [
  "1tap HvH CS:GO // OSINT Intelligence",
  "Поиск данных по открытым источникам",
  "Custom Lua • Anti-Aim • Open-Source Recon"
];
const typeEl = document.getElementById('typewriter');
let pIndex = 0;
let cIndex = 0;
let isDeleting = false;

function typeLoop() {
  if (!typeEl) return;
  const current = phrases[pIndex];
  if (isDeleting) {
    typeEl.textContent = current.substring(0, cIndex - 1);
    cIndex--;
  } else {
    typeEl.textContent = current.substring(0, cIndex + 1);
    cIndex++;
  }

  let speed = isDeleting ? 28 : 52;
  if (!isDeleting && cIndex === current.length) {
    speed = 2200;
    isDeleting = true;
  } else if (isDeleting && cIndex === 0) {
    isDeleting = false;
    pIndex = (pIndex + 1) % phrases.length;
    speed = 350;
  }
  setTimeout(typeLoop, speed);
}
typeLoop();

const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
const bgParticles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

for (let i = 0; i < 55; i++) {
  bgParticles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.7 + 0.4,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -Math.random() * 0.65 - 0.15,
    alpha: Math.random() * 0.65 + 0.15
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  bgParticles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    if (p.y < 0) {
      p.y = canvas.height;
      p.x = Math.random() * canvas.width;
    }
    if (p.x < 0) p.x = canvas.width;
    if (p.x > canvas.width) p.x = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
    ctx.shadowBlur = 8;
    ctx.shadowColor = '#ffffff';
    ctx.fill();
  });

  for (let i = trailParticles.length - 1; i >= 0; i--) {
    const t = trailParticles[i];
    t.x += t.vx;
    t.y += t.vy;
    t.alpha -= 0.03;
    if (t.alpha <= 0) {
      trailParticles.splice(i, 1);
      continue;
    }
    ctx.beginPath();
    ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${t.alpha})`;
    ctx.fill();
  }

  requestAnimationFrame(animate);
}
animate();

function copyText(text, message) {
  navigator.clipboard.writeText(text);
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }
}
