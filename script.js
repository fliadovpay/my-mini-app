// 1. Экран входа
const enterScreen = document.getElementById('enter-screen');
enterScreen.addEventListener('click', () => {
  enterScreen.classList.add('hidden');
});

// 2. Слежение глаза за курсором и 3D-эффект карточки
const eyeContainer = document.getElementById('eye-container');
const pupil = document.getElementById('pupil');
const card = document.getElementById('card');
const bgScene = document.getElementById('bg-scene');

document.addEventListener('mousemove', (e) => {
  const { clientX, clientY } = e;
  const winW = window.innerWidth;
  const winH = window.innerHeight;

  const rect = eyeContainer.getBoundingClientRect();
  const eyeCenterX = rect.left + rect.width / 2;
  const eyeCenterY = rect.top + rect.height / 2;

  const angle = Math.atan2(clientY - eyeCenterY, clientX - eyeCenterX);
  const distance = Math.min(11, Math.hypot(clientX - eyeCenterX, clientY - eyeCenterY) / 18);

  const moveX = Math.cos(angle) * distance;
  const moveY = Math.sin(angle) * distance * 0.55;
  pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;

  const cardRect = card.getBoundingClientRect();
  const relX = ((clientX - cardRect.left) / cardRect.width) * 100;
  const relY = ((clientY - cardRect.top) / cardRect.height) * 100;
  card.style.setProperty('--mx', `${relX}%`);
  card.style.setProperty('--my', `${relY}%`);

  const normX = (clientX / winW - 0.5) * 2;
  const normY = (clientY / winH - 0.5) * 2;
  card.style.transform = `rotateY(${normX * 5}deg) rotateX(${-normY * 5}deg)`;
  bgScene.style.transform = `translate(${-normX * 10}px, ${-normY * 10}px) scale(1.04)`;
});

document.addEventListener('mouseleave', () => {
  pupil.style.transform = `translate(0px, 0px)`;
  card.style.transform = `rotateY(0deg) rotateX(0deg)`;
});

// 3. Эффект печатной машинки
const phrases = [
  "1tap HvH CS:GO • OSINT & Open-Source Intelligence",
  "Поиск информации по открытым источникам • OSINT",
  "HvH legacy / custom lua & anti-aim configs"
];
const typeEl = document.getElementById('typewriter');
let pIndex = 0;
let cIndex = 0;
let isDeleting = false;

function typeLoop() {
  const current = phrases[pIndex];
  if (isDeleting) {
    typeEl.textContent = current.substring(0, cIndex - 1);
    cIndex--;
  } else {
    typeEl.textContent = current.substring(0, cIndex + 1);
    cIndex++;
  }

  let speed = isDeleting ? 30 : 55;
  if (!isDeleting && cIndex === current.length) {
    speed = 2200;
    isDeleting = true;
  } else if (isDeleting && cIndex === 0) {
    isDeleting = false;
    pIndex = (pIndex + 1) % phrases.length;
    speed = 400;
  }
  setTimeout(typeLoop, speed);
}
typeLoop();

// 4. Анимация частиц на фоне
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.5,
    vx: (Math.random() - 0.5) * 0.4,
    vy: -Math.random() * 0.6 - 0.15,
    alpha: Math.random() * 0.7 + 0.2
  });
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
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
    ctx.shadowBlur = 6;
    ctx.shadowColor = '#ffffff';
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// 5. Уведомление при копировании
function copyText(text, message) {
  navigator.clipboard.writeText(text);
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}
