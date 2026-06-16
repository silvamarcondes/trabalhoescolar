/* =========================================
   SEMINÁRIO IA — script.js
   Enhanced navigation & visual effects
========================================= */

const slides       = document.querySelectorAll('.slide');
const nextBtn      = document.querySelector('.next');
const prevBtn      = document.querySelector('.prev');
const progressEl   = document.getElementById('progress');
const currentEl    = document.getElementById('currentSlide');
const totalEl      = document.getElementById('totalSlides');

let current = 0;
const total = slides.length;
if (totalEl) totalEl.textContent = total;

/* ── SHOW SLIDE ─────────────────────────── */
function showSlide(index) {
  slides[current].classList.remove('active');
  current = Math.max(0, Math.min(index, total - 1));
  slides[current].classList.add('active');

  if (currentEl) currentEl.textContent = current + 1;

  const pct = ((current + 1) / total) * 100;
  if (progressEl) progressEl.style.width = pct + '%';

  // Scroll back to top on each slide
  slides[current].scrollTop = 0;

  animateIn();
  animateBars();
}

function nextSlide() { showSlide(current + 1); }
function prevSlide() { showSlide(current - 1); }

/* ── ANIMATE ELEMENTS IN ────────────────── */
function animateIn() {
  const s = slides[current];
  const els = s.querySelectorAll(
    'h1,h2,.eyebrow,p,li,.ethics-card,.timeline-item,.glass-card,' +
    '.stat-card,blockquote,.proposal-item,.law-card,.movie-card,' +
    '.case-facts,.case-consequence,.syn-node,.con-pill,.bio-card,' +
    '.highlight-box,.pill,.icon-item,.consequence-item,.bar-item'
  );
  els.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'none';
    setTimeout(() => {
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 60 + i * 55);
  });
}

/* ── BAR CHART ANIMATION ────────────────── */
function animateBars() {
  const bars = slides[current].querySelectorAll('.bar');
  bars.forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => {
      bar.style.width = target;
    }, 400);
  });
}

/* ── TYPING EFFECT (SLIDE 1 TITLE) ──────── */
function typeTitle() {
  const title = document.querySelector('.main-title');
  if (!title) return;
  const original = title.innerHTML;
  const text = title.innerText;
  title.innerHTML = '';
  let i = 0;
  function step() {
    if (i <= text.length) {
      // Restore HTML tags once we pass them
      const fragment = text.slice(0, i);
      title.innerHTML = fragment
        .replace('Impactos e Desafios Éticos da', 'Impactos e Desafios Éticos da')
        .replace('no Mercado de Trabalho Brasileiro', 'no Mercado de Trabalho Brasileiro');
      i++;
      setTimeout(step, 18);
    } else {
      // Restore full HTML with spans
      title.innerHTML = original;
    }
  }
  step();
}

/* ── BUTTONS ────────────────────────────── */
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

/* ── KEYBOARD ───────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
  if (e.key === 'ArrowLeft')  prevSlide();
  if (e.key === 'Home')       showSlide(0);
  if (e.key === 'End')        showSlide(total - 1);
});

/* ── TOUCH / SWIPE ──────────────────────── */
let touchX = 0;
document.addEventListener('touchstart', e => { touchX = e.changedTouches[0].screenX; });
document.addEventListener('touchend',   e => {
  const dx = e.changedTouches[0].screenX - touchX;
  if (dx < -50) nextSlide();
  if (dx > 50)  prevSlide();
});

/* ── CANVAS PARTICLE BACKGROUND ─────────── */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const DOTS = 60;
  const dots = Array.from({ length: DOTS }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.6 + 0.4,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.5 + 0.2,
  }));

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Nebula gradient blobs
    const blobs = [
      { x: W * 0.15, y: H * 0.2,  r: W * 0.35, c: 'rgba(59,130,246,0.12)' },
      { x: W * 0.8,  y: H * 0.35, r: W * 0.28, c: 'rgba(99,102,241,0.10)' },
      { x: W * 0.5,  y: H * 0.85, r: W * 0.30, c: 'rgba(6,182,212,0.08)'  },
    ];
    blobs.forEach(b => {
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, b.c);
      g.addColorStop(1, 'transparent');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Dots
    dots.forEach(d => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0) d.x = W;
      if (d.x > W) d.x = 0;
      if (d.y < 0) d.y = H;
      if (d.y > H) d.y = 0;

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(148,163,184,${d.alpha})`;
      ctx.fill();
    });

    // Lines between close dots
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  draw();
})();

/* ── INIT ───────────────────────────────── */
showSlide(0);
setTimeout(typeTitle, 200);
