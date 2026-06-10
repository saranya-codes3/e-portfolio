/* =====================================================
   Saranya Mani Bala — E-Portfolio JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ─── Particle Canvas ───────────────────────────────
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrame;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.3,
      dy: -(Math.random() * 0.5 + 0.1),
      alpha: Math.random() * 0.5 + 0.1,
      color: ['255,143,171','196,181,253','255,200,221','167,139,250'][Math.floor(Math.random() * 4)]
    };
  }

  function initParticles() {
    particles = Array.from({ length: 80 }, createParticle);
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.y < -5 || p.x < -5 || p.x > canvas.width + 5) {
        particles[i] = createParticle();
        particles[i].y = canvas.height + 5;
      }
    });
    animFrame = requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  initParticles();
  animateParticles();
  window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });


  // ─── Navbar Scroll Effect ──────────────────────────
  const navbar = document.getElementById('navbar');
  const scrollTopBtn = document.getElementById('scroll-top');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    navbar.classList.toggle('scrolled', scrolled > 50);
    scrollTopBtn.classList.toggle('visible', scrolled > 400);
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ─── Hamburger Menu ────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const isOpen = mobileMenu.classList.contains('open');
    hamburger.innerHTML = isOpen
      ? '<span style="transform:rotate(45deg) translate(5px,5px)"></span><span style="opacity:0"></span><span style="transform:rotate(-45deg) translate(5px,-5px)"></span>'
      : '<span></span><span></span><span></span>';
  });

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.innerHTML = '<span></span><span></span><span></span>';
    });
  });


  // ─── Hero Role Rotator ─────────────────────────────
  const roles = document.querySelectorAll('.role');
  let roleIdx = 0;

  setInterval(() => {
    roles[roleIdx].classList.remove('active');
    roleIdx = (roleIdx + 1) % roles.length;
    roles[roleIdx].classList.add('active');
  }, 2200);


  // ─── Intersection Observer (Reveal) ───────────────
  const revealEls = document.querySelectorAll(
    '.about-grid, .traits-grid, .masonry-grid, .connect-grid, .manifesto-wrap, .section-header, .profile-card, .about-content, .tab-nav, .tab-panels'
  );

  revealEls.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  // ─── Stat Counter Animation ────────────────────────
  const statNums = document.querySelectorAll('.stat-num');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const step = Math.ceil(target / 30);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current;
          if (current >= target) clearInterval(timer);
        }, 50);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(n => statsObserver.observe(n));


  // ─── Skill Meter Animation ─────────────────────────
  const meterFills = document.querySelectorAll('.meter-fill');
  const meterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.w + '%';
        meterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  meterFills.forEach(m => meterObserver.observe(m));


  // ─── Tab System ────────────────────────────────────
  const tabPills = document.querySelectorAll('.tab-pill');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const target = pill.dataset.tab;
      tabPills.forEach(p => p.classList.remove('active'));
      tabPanels.forEach(panel => panel.classList.remove('active'));
      pill.classList.add('active');
      const activePanel = document.getElementById('panel-' + target);
      if (activePanel) activePanel.classList.add('active');
    });
  });


  // ─── Sketch Slider ─────────────────────────────────
  let sketchIdx = 0;
  const sketches = document.querySelectorAll('.sketch-slide');
  const skDots = document.querySelectorAll('.sk-dot');

  function goToSketch(i) {
    sketches[sketchIdx].classList.remove('active');
    skDots[sketchIdx].classList.remove('active');
    sketchIdx = (i + sketches.length) % sketches.length;
    sketches[sketchIdx].classList.add('active');
    skDots[sketchIdx].classList.add('active');
  }

  window.moveSketch = function(dir) { goToSketch(sketchIdx + dir); };

  skDots.forEach((dot, i) => {
    dot.addEventListener('click', () => goToSketch(i));
  });

  // Auto-advance sketch
  setInterval(() => goToSketch(sketchIdx + 1), 4000);


  // ─── Gallery item hover stagger ────────────────────
  const mgItems = document.querySelectorAll('.mg-item');
  mgItems.forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.06}s`;
  });

  const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  mgItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    galleryObserver.observe(item);
  });


  // ─── Smooth Nav Active Tracking ────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === '#' + id) {
            link.style.color = 'var(--rose)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));


  // ─── Book 3D hover effect ──────────────────────────
  const book = document.getElementById('book-3d');
  if (book) {
    const wrap = book.parentElement;
    wrap.addEventListener('mousemove', (e) => {
      const rect = wrap.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = (e.clientY - cy) / rect.height * 15;
      const ry = -(e.clientX - cx) / rect.width * 20;
      book.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.04)`;
    });
    wrap.addEventListener('mouseleave', () => {
      book.style.transform = 'rotateY(-12deg) rotateX(4deg)';
    });
  }


  // ─── Typewriter in Hero ────────────────────────────
  const tagline = document.querySelector('.hero-tagline');
  if (tagline) {
    const text = tagline.textContent;
    tagline.textContent = '';
    tagline.style.borderRight = '2px solid var(--rose)';
    let charIdx = 0;
    const typeTimer = setInterval(() => {
      tagline.textContent += text[charIdx];
      charIdx++;
      if (charIdx >= text.length) {
        clearInterval(typeTimer);
        tagline.style.borderRight = 'none';
      }
    }, 45);
  }


  // ─── Cursor glow effect ────────────────────────────
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed; pointer-events: none; z-index: 9999;
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(255,143,171,0.06) 0%, transparent 70%);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });


  // ─── Connect cards stagger reveal ─────────────────
  const connectCards = document.querySelectorAll('.connect-card');
  const connectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 100);
        connectObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  connectCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`;
    connectObserver.observe(card);
  });


  // ─── Trait cards stagger ───────────────────────────
  const traitCards = document.querySelectorAll('.trait-card');
  const traitObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        traitObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  traitCards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`;
    traitObserver.observe(card);
  });

});
