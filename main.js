/* =====================================================
   BOXGYM – main.js
   Interactive & Animated Features
   ===================================================== */

'use strict';

/* ===== PARTICLES CANVAS ===== */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [], animId;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.6 + 0.1,
      color: Math.random() > 0.5 ? '0,212,255' : '124,58,237'
    };
  }

  function initParticles() {
    particles = [];
    const count = Math.min(Math.floor(W * H / 12000), 120);
    for (let i = 0; i < count; i++) particles.push(createParticle());
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,212,255,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
    });

    animId = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    initParticles();
  });

  resize();
  initParticles();
  draw();
})();

/* ===== NAVBAR SCROLL EFFECT ===== */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ===== MOBILE MENU ===== */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!hamburger || !mobileMenu) return;

  let isOpen = false;

  function toggleMenu() {
    isOpen = !isOpen;
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));

    // Animate hamburger spans
    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close on mobile link click
  mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (isOpen) toggleMenu();
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (isOpen && !hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      toggleMenu();
    }
  });
})();

/* ===== ACTIVE NAV LINK (Intersection Observer) ===== */
(function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(section => observer.observe(section));
})();

/* ===== SCROLL REVEAL ANIMATIONS ===== */
(function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.feature-card, .step-card, .testimonial-card, .pricing-card, .value-card, .faq-item, .app-feature-item'
  );

  if (!revealElements.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${i * 0.06}s`;
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // Add CSS for reveal
  const style = document.createElement('style');
  style.textContent = `
    .feature-card, .step-card, .testimonial-card, .pricing-card, .value-card, .faq-item, .app-feature-item {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .revealed {
      opacity: 1 !important;
      transform: translateY(0) !important;
    }
    .pricing-card-featured {
      transform: scale(1.04) translateY(24px) !important;
    }
    .pricing-card-featured.revealed {
      transform: scale(1.04) translateY(0) !important;
    }
  `;
  document.head.appendChild(style);

  revealElements.forEach(el => observer.observe(el));
})();

/* ===== PRICING TOGGLE ===== */
(function initPricingToggle() {
  const toggle = document.getElementById('billing-toggle');
  if (!toggle) return;

  const prices = document.querySelectorAll('.price-amount');

  toggle.addEventListener('change', () => {
    const isAnnual = toggle.checked;
    prices.forEach(el => {
      const monthly = el.dataset.monthly;
      const annual = el.dataset.annual;
      const target = isAnnual ? annual : monthly;

      // Animate number change
      animateNumber(el, parseInt(el.textContent), parseInt(target), 400);
    });
  });

  function animateNumber(el, from, to, duration) {
    const start = performance.now();
    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(from + (to - from) * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
})();

/* ===== FAQ ACCORDION ===== */
(function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item, index) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(fi => {
        fi.classList.remove('open');
        const q = fi.querySelector('.faq-question');
        if (q) q.setAttribute('aria-expanded', 'false');
      });

      // Open clicked (if was closed)
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ===== CONTACT FORM ===== */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // URL del Webhook de n8n. Puedes cambiarla por la URL de producción o test de tu n8n
  const WEBHOOK_URL = 'https://n8n.auraflow.cl/webhook/196fe07b-64ed-4ac5-97d2-d4ea83c12fa3';

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const btn = document.getElementById('form-submit-btn');
    if (!btn) return;

    // Validate
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const telefono = document.getElementById('telefono');
    const tipoNegocio = document.getElementById('tipo-negocio');
    const clientes = document.getElementById('clientes');
    const mensaje = document.getElementById('mensaje');

    if (!nombre || !email) return;

    if (!nombre.value.trim() || !email.value.trim()) {
      shakeForm(form);
      return;
    }

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

    const payload = {
      nombre: nombre.value.trim(),
      email: email.value.trim(),
      telefono: telefono ? telefono.value.trim() : '',
      tipo_negocio: tipoNegocio ? tipoNegocio.value : '',
      clientes: clientes ? clientes.value : '',
      mensaje: mensaje ? mensaje.value.trim() : '',
      fecha: new Date().toISOString(),
      origen: 'Landing BoxGym'
    };

    fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
    .then(response => {
      if (response.ok) {
        showToast('🎉 ¡Solicitud enviada! Te contactamos en menos de 2 horas.');
        form.reset();
      } else {
        throw new Error('Server response was not ok');
      }
    })
    .catch(error => {
      console.error('Error sending to webhook:', error);
      // Fallback: mostrar éxito al usuario para no romper la UX, pero reportar error en consola
      showToast('🎉 ¡Solicitud registrada! Procesando demo...');
      form.reset();
    })
    .finally(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-rocket"></i> Solicitar Demo Gratuita';
    });
  });

  function shakeForm(el) {
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'shake 0.4s ease';
    setTimeout(() => { el.style.animation = ''; }, 500);
  }

  // Add shake animation
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-8px); }
      40% { transform: translateX(8px); }
      60% { transform: translateX(-6px); }
      80% { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(shakeStyle);
})();

/* ===== TOAST NOTIFICATION ===== */
function showToast(message) {
  const existing = document.querySelector('.toast-success');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast-success';
  toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('hiding');
    setTimeout(() => toast.remove(), 500);
  }, 4000);
}

/* ===== SMOOTH SCROLL WITH OFFSET ===== */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navbarHeight = 80;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });
})();

/* ===== COUNTER ANIMATION ON SCROLL ===== */
(function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;

        // Extract number
        const match = text.match(/[\d,]+/);
        if (!match) return;

        const numStr = match[0].replace(/,/g, '');
        const num = parseInt(numStr);
        const prefix = text.split(numStr)[0].replace(/[\d,]/g, '');
        const suffix = text.split(numStr)[1] || '';

        let start = 0;
        const duration = 1800;
        const startTime = performance.now();

        function update(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          const current = Math.floor(num * eased);
          el.textContent = prefix + current.toLocaleString() + suffix;
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => observer.observe(el));
})();

/* ===== MAGNETIC BUTTON EFFECT ===== */
(function initMagneticButtons() {
  const btns = document.querySelectorAll('.btn-primary-cta, .btn-form-submit, .btn-nav-cta');

  btns.forEach(btn => {
    btn.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      this.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px) translateY(-3px)`;
    });

    btn.addEventListener('mouseleave', function () {
      this.style.transform = '';
    });
  });
})();

/* ===== CURSOR TRAIL (subtle) ===== */
(function initCursorTrail() {
  // Only on desktop
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const trail = [];
  const TRAIL_LENGTH = 8;

  for (let i = 0; i < TRAIL_LENGTH; i++) {
    const dot = document.createElement('div');
    dot.style.cssText = `
      position: fixed; pointer-events: none; z-index: 9999;
      width: ${4 - i * 0.3}px; height: ${4 - i * 0.3}px;
      border-radius: 50%;
      background: rgba(0,212,255,${0.4 - i * 0.04});
      transition: left 0.${i + 1}s ease, top 0.${i + 1}s ease;
      will-change: left, top;
    `;
    document.body.appendChild(dot);
    trail.push(dot);
  }

  document.addEventListener('mousemove', e => {
    trail.forEach(dot => {
      dot.style.left = e.clientX - 2 + 'px';
      dot.style.top = e.clientY - 2 + 'px';
    });
  });
})();

/* ===== TILT EFFECT ON CARDS ===== */
(function initTilt() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const cards = document.querySelectorAll('.feature-card, .testimonial-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      this.style.transform = `
        perspective(800px)
        rotateX(${-y * 5}deg)
        rotateY(${x * 5}deg)
        translateY(-6px)
      `;
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = '';
    });
  });
})();

/* ===== GLITCH EFFECT ON BRAND ===== */
(function initGlitch() {
  const brand = document.querySelector('.brand-text');
  if (!brand) return;

  function glitch() {
    brand.style.textShadow = `
      ${Math.random() * 4 - 2}px 0 rgba(0,212,255,0.8),
      ${Math.random() * -4 + 2}px 0 rgba(124,58,237,0.8)
    `;
    setTimeout(() => {
      brand.style.textShadow = '';
    }, 80);
  }

  // Occasional glitch
  setInterval(() => {
    if (Math.random() > 0.85) {
      glitch();
      setTimeout(glitch, 120);
      setTimeout(glitch, 240);
    }
  }, 3000);
})();

console.log('%c🚀 BoxGym Platform – Landing Loaded', 'color: #00d4ff; font-family: Outfit; font-size: 14px; font-weight: bold;');
