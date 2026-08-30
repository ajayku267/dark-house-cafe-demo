/* ===================================================
   THE DARK HOUSE CAFE — JavaScript
   Handles: nav, scroll animations, menu filter,
   gallery filter, lightbox, mobile menu, demo banner
   =================================================== */

'use strict';

// ===== CONFIGURATION =====
const CONFIG = {
  whatsappNumber: '917683009929',
  whatsappMsg: 'Hi%20The%20Dark%20House%20Cafe%2C%20I%27d%20like%20to%20know%20more%20about%20your%20cafe%20and%20menu.',
  phone: '+917683009929',
  mapsUrl: 'https://maps.google.com/?q=The+Dark+House+Cafe,+Aggarwal+Plaza,+Sector+18,+Raj+Nagar+Extension,+Ghaziabad',
  googleMapsEmbed: 'https://maps.google.com/maps?q=The+Dark+House+Cafe,+Aggarwal+Plaza,+Sector+18,+Raj+Nagar+Extension,+Ghaziabad,+UP&output=embed',
  instagramUrl: '', // Add verified URL before launch
  facebookUrl: '', // Add verified URL before launch
};

// ===== DOM READY =====
document.addEventListener('DOMContentLoaded', () => {
  initDemoBanner();
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initMenuFilter();
  initGalleryFilter();
  initLightbox();
  initActiveNav();
  initSmoothScroll();
});

// ===== DEMO BANNER =====
function initDemoBanner() {
  const banner = document.getElementById('demo-banner');
  const closeBtn = document.getElementById('demo-close');
  const navbar = document.getElementById('navbar');

  if (!banner || !closeBtn) return;

  closeBtn.addEventListener('click', () => {
    banner.classList.add('hidden');
    if (navbar) {
      navbar.classList.add('demo-hidden');
      navbar.style.top = '0';
    }
  });
}

// ===== NAVBAR SCROLL =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    const banner = document.getElementById('demo-banner');
    const bannerHidden = banner?.classList.contains('hidden');

    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
      if (!bannerHidden) {
        navbar.style.top = '0';
      }
    } else {
      navbar.classList.remove('scrolled');
      if (!bannerHidden) {
        const bannerHeight = banner ? banner.offsetHeight : 32;
        navbar.style.top = bannerHeight + 'px';
      }
    }

    lastScroll = currentScroll;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Run on load
}

// ===== MOBILE MENU =====
function initMobileMenu() {
  const hamburger = document.getElementById('nav-hamburger');
  const navLinks = document.getElementById('nav-links');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen.toString());
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on overlay click
  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // Keyboard: close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });
}

// ===== SCROLL ANIMATIONS (IntersectionObserver) =====
function initScrollAnimations() {
  if (!('IntersectionObserver' in window)) {
    // Fallback: reveal all
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
      .forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right')
    .forEach(el => observer.observe(el));
}

// ===== MENU FILTER =====
function initMenuFilter() {
  const categoryBtns = document.querySelectorAll('.cat-btn');
  const menuCards = document.querySelectorAll('.menu-card');
  const menuGrid = document.getElementById('menu-grid');

  if (!categoryBtns.length || !menuCards.length) return;

  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedCat = btn.dataset.cat;

      // Update button states
      categoryBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', (b === btn).toString());
      });

      // Filter cards with animation
      menuCards.forEach(card => {
        const cats = card.dataset.cat ? card.dataset.cat.split(' ') : [];

        if (selectedCat === 'all' || cats.includes(selectedCat)) {
          card.style.display = '';
          // Trigger reflow for animation
          requestAnimationFrame(() => {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            });
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ===== GALLERY FILTER =====
function initGalleryFilter() {
  const galleryBtns = document.querySelectorAll('.gal-btn');
  const galleryItems = document.querySelectorAll('.gal-item');

  if (!galleryBtns.length || !galleryItems.length) return;

  galleryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedCat = btn.dataset.gcat;

      galleryBtns.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', (b === btn).toString());
      });

      galleryItems.forEach(item => {
        const itemCat = item.dataset.gcat;

        if (selectedCat === 'all' || itemCat === selectedCat) {
          item.classList.remove('hidden');
          item.style.opacity = '0';
          requestAnimationFrame(() => {
            item.style.transition = 'opacity 0.35s ease';
            item.style.opacity = '1';
          });
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// ===== LIGHTBOX =====
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  if (!lightbox) return;

  // Open on button click
  document.querySelectorAll('.gal-lightbox-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const src = btn.dataset.src;
      const alt = btn.dataset.alt || '';

      if (lightboxImg) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
      }
      if (lightboxCaption) lightboxCaption.textContent = alt;

      lightbox.removeAttribute('hidden');
      document.body.style.overflow = 'hidden';
      lightboxClose?.focus();
    });
  });

  // Also open on gallery item click
  document.querySelectorAll('.gal-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const btn = item.querySelector('.gal-lightbox-btn');
      if (btn && !e.target.classList.contains('gal-lightbox-btn')) {
        btn.click();
      }
    });
  });

  // Close handlers
  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
    if (lightboxImg) { lightboxImg.src = ''; lightboxImg.alt = ''; }
  }

  lightboxClose?.addEventListener('click', closeLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hasAttribute('hidden')) {
      closeLightbox();
    }
  });
}

// ===== ACTIVE NAV ON SCROLL =====
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: '-40% 0px -50% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      if (!targetId) return;

      const target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();

      const navbar = document.getElementById('navbar');
      const navHeight = navbar ? navbar.offsetHeight : 72;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}
