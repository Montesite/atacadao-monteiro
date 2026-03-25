'use strict';

/* =============================================
   ATACADÃO MONTEIRO — script.js
   ============================================= */

// ── 1. HAMBURGER MENU ───────────────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const overlay = document.getElementById('overlay');

function openMenu() {
  mobileNav.classList.add('open');
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  mobileNav.setAttribute('aria-hidden', 'false');
  if (overlay) overlay.classList.add('show');
}

function closeMenu() {
  mobileNav.classList.remove('open');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileNav.setAttribute('aria-hidden', 'true');
  if (overlay) overlay.classList.remove('show');
}

hamburger.addEventListener('click', () => {
  mobileNav.classList.contains('open') ? closeMenu() : openMenu();
});

document.querySelectorAll('.mobile-nav a').forEach(link => {
  link.addEventListener('click', closeMenu);
});

if (overlay) overlay.addEventListener('click', closeMenu);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
    closeMenu();
    hamburger.focus();
  }
});


// ── 2. HEADER SOMBRA NO SCROLL ──────────────────
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });


// ── 3. COUNTERS ANIMADOS ─────────────────────────
const animateCounter = (el) => {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const start = performance.now();

  const step = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };

  requestAnimationFrame(step);
};

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));


// ── 4. RIPPLE NOS BOTÕES ─────────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const circle = document.createElement('span');
    const size = Math.max(rect.width, rect.height);

    circle.className = 'ripple';
    circle.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,255,255,0.8), transparent);
      pointer-events: none;
      animation: ripple-animation 0.7s ease-out;
    `;

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
  });
});


// ── 5. TILT 3D NOS CARDS ────────────────────
if (!('ontouchstart' in window)) {
  document.querySelectorAll('.produto-card, .dif-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateZ(6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}


// ── 6. REVEAL NO SCROLL (IntersectionObserver) ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      setTimeout(() => el.classList.add('visible'), 60);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.produto-card, .dif-card, ' +
  '.sobre-texto, .mvv-card, ' +
  '.contato-card, .mapa-container, ' +
  '.section-tag'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});


// ── 7. SMOOTH SCROLL ────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const headerH = document.querySelector('header')?.offsetHeight || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - headerH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});




// ── 9. EFEITO DE TRANSIÇÃO NOS CARDS ────────────
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, i * 50);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.produto-card, .dif-card').forEach((card) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(10px)';
  card.style.transition = 'all 0.6s ease-out';
  cardObserver.observe(card);
});


// ── 10. ANIMAÇÃO DE SEÇÕES ──────────────────────
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('section').forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(10px)';
  section.style.transition = 'all 0.8s ease-out';
  sectionObserver.observe(section);
});


// ── 11. HOVER EFFECTS NOS CARDS DE CONTATO ──────
document.querySelectorAll('.contato-card, .mapa-container').forEach(card => {
  card.addEventListener('mouseenter', function () {
    this.style.transition = 'all 0.4s ease';
  });
});


// ── 12. EFEITO DE GLOW NOS BOTÕES ────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mousemove', function (e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    this.style.setProperty('--mouse-x', x + 'px');
    this.style.setProperty('--mouse-y', y + 'px');
  });

  btn.addEventListener('mouseleave', function () {
    this.style.removeProperty('--mouse-x');
    this.style.removeProperty('--mouse-y');
  });
});


// ── 13. ANIMAÇÃO AO CARREGAR A PÁGINA ────────────
window.addEventListener('load', () => {
  document.body.style.animation = 'fadeInBody 0.8s ease-out';
});

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInBody {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }

  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  @keyframes glow-pulse {
    0%, 100% { box-shadow: 0 0 20px rgba(244, 185, 70, 0.3); }
    50% { box-shadow: 0 0 40px rgba(244, 185, 70, 0.6); }
  }

  @keyframes slide-in-left {
    from { opacity: 0; transform: translateX(-40px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes slide-in-right {
    from { opacity: 0; transform: translateX(40px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes fade-in-up {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes bounce-subtle {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
`;
document.head.appendChild(style);


// ── 14. CARROSSEL DE IMAGENS ────────────────────
const modal = document.getElementById('modalCarrossel');
const modalClose = document.getElementById('modalClose');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carrosselImgs = document.querySelectorAll('.carrossel-img');
const currentImgSpan = document.getElementById('currentImg');
const totalImgSpan = document.getElementById('totalImg');

let currentImgIndex = 0;
const totalImgs = carrosselImgs.length;

totalImgSpan.textContent = totalImgs;

// Abrir modal ao clicar nas imagens dos produtos
document.querySelectorAll('.produto-imagem-full').forEach((img, index) => {
  img.addEventListener('click', () => {
    currentImgIndex = index;
    showImage(currentImgIndex);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
  img.style.cursor = 'pointer';
});

function showImage(index) {
  carrosselImgs.forEach(img => img.classList.remove('active'));
  carrosselImgs[index].classList.add('active');
  currentImgSpan.textContent = index + 1;
}

function nextImage() {
  currentImgIndex = (currentImgIndex + 1) % totalImgs;
  showImage(currentImgIndex);
}

function prevImage() {
  currentImgIndex = (currentImgIndex - 1 + totalImgs) % totalImgs;
  showImage(currentImgIndex);
}

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';
}

nextBtn.addEventListener('click', nextImage);
prevBtn.addEventListener('click', prevImage);
modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('active')) return;
  if (e.key === 'ArrowRight') nextImage();
  if (e.key === 'ArrowLeft') prevImage();
  if (e.key === 'Escape') closeModal();
});


// ── 15. ACCORDION FAQ ────────────────────────────
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', function() {
    const faqItem = this.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');

    // Fecha todos os outros itens
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });

    // Abre/fecha o item clicado
    if (!isActive) {
      faqItem.classList.add('active');
    }
  });
});

// Abre o primeiro FAQ ao carregar
window.addEventListener('load', () => {
  const firstFaq = document.querySelector('.faq-item');
  if (firstFaq) {
    firstFaq.classList.add('active');
  }
});


// ── 16. PARALLAX DINÂMICO E SCROLL EFFECTS ───────
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Parallax nas seções com background
  document.querySelectorAll('.hero, .sobre-section, .produtos-section, .diferenciais-section, .contato-section').forEach(section => {
    const offset = scrollY * 0.5;
    section.style.backgroundPosition = `center ${offset}px`;
  });
}, { passive: true });

// ── 17. SCROLL ZOOM EFFECT NOS CARDS ─────────────
const observerZoom = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'scale(1)';
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.produto-card, .dif-card, .mvv-card').forEach(card => {
  card.style.opacity = '0.8';
  card.style.transform = 'scale(0.95)';
  card.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
  observerZoom.observe(card);
});
