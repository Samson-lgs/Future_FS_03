/* ═══════════════════════════════════════
   main.js — The Artisan Café & Bakery
   Enhanced Multi-Page JavaScript
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ─── PRELOADER ─── */
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.pointerEvents = 'none';
        setTimeout(() => preloader.style.display = 'none', 500);
      }, 800);
    });
    // failsafe
    setTimeout(() => {
      if (preloader) {
        preloader.style.opacity = '0';
        preloader.style.pointerEvents = 'none';
      }
    }, 4000);
  }

  /* ─── AOS INIT ─── */
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 80 });
  }

  /* ─── CUSTOM CURSOR ─── */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  if (cursorDot && cursorRing && window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      cursorDot.style.left = e.clientX + 'px';
      cursorDot.style.top = e.clientY + 'px';
      cursorRing.style.left = e.clientX + 'px';
      cursorRing.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .menu-card, .gallery-item, .faq-question').forEach(el => {
      el.addEventListener('mouseenter', () => { cursorDot.classList.add('active'); cursorRing.classList.add('active'); });
      el.addEventListener('mouseleave', () => { cursorDot.classList.remove('active'); cursorRing.classList.remove('active'); });
    });
  } else {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorRing) cursorRing.style.display = 'none';
  }

  /* ─── DARK MODE TOGGLE ─── */
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('artisan-theme');
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('artisan-theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('artisan-theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      }
    });
  }

  /* ─── NAVBAR SCROLL ─── */
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  /* ─── MOBILE MENU ─── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ─── PAGE TRANSITION ─── */
  const pageTransition = document.getElementById('pageTransition');
  // Hide transition overlay on page load
  if (pageTransition) {
    pageTransition.style.opacity = '0';
    setTimeout(() => { pageTransition.style.display = 'none'; }, 500);
  }
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.endsWith('.html') && !href.startsWith('http') && !href.startsWith('#') && !link.hasAttribute('target')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (pageTransition) {
          pageTransition.style.display = 'flex';
          pageTransition.style.opacity = '1';
          pageTransition.classList.add('active');
          setTimeout(() => { window.location.href = href; }, 500);
        } else {
          window.location.href = href;
        }
      });
    }
  });

  /* ─── COUNTER ANIMATION ─── */
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
      const update = () => {
        current += step;
        if (current < target) {
          el.textContent = Math.floor(current).toLocaleString();
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toLocaleString();
        }
      };
      update();
    };
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(c => counterObserver.observe(c));
  }

  /* ─── SMOOTH SCROLL ─── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ─── MENU FILTER (Menu Page) ─── */
  const menuFilters = document.querySelectorAll('.menu-filters .filter-btn, .gallery-filters .filter-btn');
  menuFilters.forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.menu-filters, .gallery-filters');
      if (!parent) return;
      parent.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const isMenu = parent.classList.contains('menu-filters');
      const items = document.querySelectorAll(isMenu ? '.menu-card' : '.gallery-item');

      items.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = '';
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          });
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => { item.style.display = 'none'; }, 400);
        }
      });
    });
  });

  /* ─── MENU VIEW TOGGLE ─── */
  const viewBtns = document.querySelectorAll('.view-btn');
  const menuGrid = document.getElementById('menuGrid');
  viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      viewBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const view = btn.getAttribute('data-view');
      if (menuGrid) {
        if (view === 'list') {
          menuGrid.classList.add('list-view');
        } else {
          menuGrid.classList.remove('list-view');
        }
      }
    });
  });

  /* ─── GALLERY LIGHTBOX ─── */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const galleryItems = document.querySelectorAll('.gallery-item');
  let currentGalleryIndex = 0;
  let visibleItems = [];

  const openLightbox = (index) => {
    visibleItems = Array.from(galleryItems).filter(item => item.style.display !== 'none');
    currentGalleryIndex = index;
    if (lightbox && lightboxImg && visibleItems[currentGalleryIndex]) {
      const img = visibleItems[currentGalleryIndex].querySelector('img');
      lightboxImg.src = img.src.replace(/w=\d+&h=\d+/, 'w=1200&h=900');
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  const navigateLightbox = (dir) => {
    currentGalleryIndex = (currentGalleryIndex + dir + visibleItems.length) % visibleItems.length;
    if (lightboxImg && visibleItems[currentGalleryIndex]) {
      const img = visibleItems[currentGalleryIndex].querySelector('img');
      lightboxImg.style.opacity = '0';
      setTimeout(() => {
        lightboxImg.src = img.src.replace(/w=\d+&h=\d+/, 'w=1200&h=900');
        lightboxImg.alt = img.alt;
        lightboxImg.style.opacity = '1';
      }, 200);
    }
  };

  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });

  if (lightbox) {
    lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-nav.prev')?.addEventListener('click', () => navigateLightbox(-1));
    lightbox.querySelector('.lightbox-nav.next')?.addEventListener('click', () => navigateLightbox(1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  /* ─── FAQ ACCORDION ─── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');

      // close all
      document.querySelectorAll('.faq-item.active').forEach(active => {
        active.classList.remove('active');
        const answer = active.querySelector('.faq-answer');
        if (answer) answer.style.maxHeight = null;
      });

      // open clicked
      if (!isActive) {
        item.classList.add('active');
        const answer = item.querySelector('.faq-answer');
        if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ─── CONTACT FORM ─── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      const origHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = '#27ae60';
        contactForm.reset();
        setTimeout(() => {
          btn.innerHTML = origHTML;
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  /* ─── NEWSLETTER FORM ─── */
  const newsletters = document.querySelectorAll('.newsletter-form');
  newsletters.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const origHTML = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.background = '#27ae60';
      form.querySelector('input').value = '';
      setTimeout(() => {
        btn.innerHTML = origHTML;
        btn.style.background = '';
      }, 3000);
    });
  });

  /* ─── BACK TO TOP ─── */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─── HERO PARTICLES ─── */
  const particlesContainer = document.getElementById('heroParticles');
  if (particlesContainer) {
    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `
        position:absolute;
        width:${Math.random() * 6 + 2}px;
        height:${Math.random() * 6 + 2}px;
        background:rgba(255,255,255,${Math.random() * 0.3 + 0.1});
        border-radius:50%;
        left:${Math.random() * 100}%;
        top:${Math.random() * 100}%;
        animation:particleFloat ${Math.random() * 8 + 6}s ease-in-out infinite;
        animation-delay:${Math.random() * 4}s;
      `;
      particlesContainer.appendChild(p);
    }
  }

  /* ─── SCROLL INDICATOR ─── */
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 200) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
      } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
      }
    });
  }

  /* ─── INSTA HOVER EFFECT ─── */
  document.querySelectorAll('.insta-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      // Optionally open Instagram
    });
  });

  /* ─── PARALLAX ON SCROLL ─── */
  const parallaxSections = document.querySelectorAll('.parallax-section');
  if (parallaxSections.length) {
    window.addEventListener('scroll', () => {
      parallaxSections.forEach(section => {
        const speed = 0.3;
        const rect = section.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const offset = rect.top * speed;
          section.style.backgroundPositionY = offset + 'px';
        }
      });
    });
  }

});

/* ─── PARTICLE KEYFRAME (injected dynamically) ─── */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes particleFloat {
    0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
    25% { transform: translate(20px, -30px) scale(1.2); opacity: 0.6; }
    50% { transform: translate(-10px, -60px) scale(0.8); opacity: 0.4; }
    75% { transform: translate(30px, -20px) scale(1.1); opacity: 0.5; }
  }
`;
document.head.appendChild(styleSheet);
