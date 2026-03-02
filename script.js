// ============================================
// ROSESKIN — Vanilla JavaScript
// ============================================

(function () {
  'use strict';

  /* ── Sticky Navbar ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    // Scroll-to-top button
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  /* ── Hamburger / Mobile Nav ── */
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobileNav');

  hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  window.closeMenu = function () {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  };

  /* ── Scroll-to-top button ── */
  const scrollTopBtn = document.getElementById('scrollTop');
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Scroll Reveal (IntersectionObserver) ── */
  const revealSelectors = '.reveal, .reveal-left, .reveal-right';
  const revealEls = document.querySelectorAll(revealSelectors);

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  /* ── Product Tab Filtering ── */
  window.filterProducts = function (category, btn) {
    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      const match = category === 'all' || card.dataset.category === category;
      card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';

      if (match) {
        card.style.display = '';
        // Small timeout to allow display change before animating opacity
        requestAnimationFrame(() => {
          card.style.opacity = '1';
          card.style.transform = '';
        });
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.96)';
        setTimeout(() => { card.style.display = 'none'; }, 350);
      }
    });
  };

  /* ── Wishlist heart toggle ── */
  document.querySelectorAll('.product-wishlist').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isLiked = btn.textContent === '❤️';
      btn.textContent = isLiked ? '🤍' : '❤️';
      btn.style.transform = 'scale(1.35)';
      setTimeout(() => { btn.style.transform = ''; }, 200);
    });
  });

  /* ── Newsletter form ── */
  window.handleSubscribe = function (e) {
    e.preventDefault();
    const input  = document.getElementById('newsletterEmail');
    const btn    = e.target.querySelector('button[type="submit"]');
    const email  = input.value.trim();

    if (!email) return;

    // Animate button
    btn.textContent = '✓ Subscribed!';
    btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
    btn.style.transform = 'scale(1.04)';

    input.value = '';
    input.disabled = true;
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = 'Subscribe ✦';
      btn.style.background = '';
      btn.style.transform = '';
      input.disabled = false;
      btn.disabled = false;
    }, 3500);
  };

  /* ── Smooth active nav-link highlight on scroll ── */
  const sections = document.querySelectorAll('section[id], div[id="hero"]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinksAll.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${id}`
            );
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(s => sectionObserver.observe(s));

  /* ── Parallax subtle hero orbs ── */
  const hero = document.getElementById('hero');
  if (hero) {
    window.addEventListener('mousemove', (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 18;
      const y = (e.clientY / innerHeight - 0.5) * 18;
      hero.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
    }, { passive: true });
  }

  /* ── Product card: "Add to Bag" feedback ── */
  document.querySelectorAll('.product-quick-add').forEach(btn => {
    btn.addEventListener('click', () => {
      const orig = btn.textContent;
      btn.textContent = '✓ Added!';
      btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
      }, 2000);
    });
  });

  /* ── Marquee pause on hover ── */
  const marqueeTrack = document.getElementById('marqueeTrack');
  if (marqueeTrack) {
    marqueeTrack.addEventListener('mouseenter', () => {
      marqueeTrack.style.animationPlayState = 'paused';
    });
    marqueeTrack.addEventListener('mouseleave', () => {
      marqueeTrack.style.animationPlayState = 'running';
    });
  }

  console.log('%c🌹 Roseskin — Premium Skincare', 'font-size:14px; color:#B5737A; font-weight:bold;');
})();
