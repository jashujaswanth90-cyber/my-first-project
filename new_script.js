// ============================================================================
// SINGLE DOMContentLoaded - ALL INITIALIZATION CONSOLIDATED HERE
// ============================================================================
document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. REGISTER GSAP PLUGINS FIRST (before any animations)
  // -------------------------------------------------------------------------
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // -------------------------------------------------------------------------
  // 2. INITIALIZE LENIS ONCE (smooth scrolling)
  // -------------------------------------------------------------------------
  let lenis;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.lenis = lenis; // expose for navigation smooth scroll
  } else {
    window.lenis = null;
  }

  // -------------------------------------------------------------------------
  // 3. HERO ENTRANCE ANIMATIONS (no ScrollTrigger - immediate)
  // -------------------------------------------------------------------------
  if (typeof gsap !== 'undefined') {
    gsap.from('.hero-brand', {
      y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.2
    });
    gsap.from('.headline .line1', {
      y: 80, opacity: 0, duration: 1.4, ease: 'power3.out', delay: 0.4
    });
    gsap.from('.headline .line2', {
      y: 80, opacity: 0, duration: 1.4, ease: 'power3.out', delay: 0.6
    });
    gsap.from('.subtitle', {
      y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.8
    });
    gsap.from('.divider', {
      scaleX: 0, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 1
    });
    gsap.from('.hero .btn', {
      y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 1.2, stagger: 0.15
    });
  }

  // -------------------------------------------------------------------------
  // 4. GSAP SCROLLTRIGGER ANIMATIONS (for sections NOT handled by jas-ac)
  // -------------------------------------------------------------------------
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    // About section
    gsap.from('.about-content h2', {
      scrollTrigger: { trigger: '.about-content h2', start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });
    gsap.from('.about-content p', {
      scrollTrigger: { trigger: '.about-content p', start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15
    });
    gsap.from('.about-content .divider', {
      scrollTrigger: { trigger: '.about-content .divider', start: 'top 85%', toggleActions: 'play none none reverse' },
      scaleX: 0, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3
    });
    gsap.from('.about-visual .profile-circle', {
      scrollTrigger: { trigger: '.about-visual', start: 'top 80%', toggleActions: 'play none none reverse' },
      scale: 0.8, opacity: 0, duration: 1.2, ease: 'elastic.out(1, 0.5)', delay: 0.2
    });
    gsap.from('.about-visual p', {
      scrollTrigger: { trigger: '.about-visual p', start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.4
    });

    // Services section - ONLY heading (cards handled by jas-ac IntersectionObserver)
    gsap.from('.services h2', {
      scrollTrigger: { trigger: '.services h2', start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });

    // Portfolio section - heading + filters (cards handled by jas-ac)
    gsap.from('.portfolio-header h2', {
      scrollTrigger: { trigger: '.portfolio-header h2', start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });
    gsap.from('.filter-btn', {
      scrollTrigger: { trigger: '.portfolio-filters', start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 30, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.08
    });

    // Workflow section
    gsap.from('.workflow-header h2', {
      scrollTrigger: { trigger: '.workflow-header h2', start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });
    // Timeline line draw (scrub)
    gsap.to('.timeline-line', {
      scrollTrigger: { trigger: '.workflow-track', start: 'top 70%', end: 'bottom 30%', scrub: 1 },
      scaleX: 1, ease: 'none'
    });
    // Workflow step numbers (steps themselves handled by jas-ac)
    gsap.from('.workflow-step .number', {
      scrollTrigger: { trigger: '.workflow-step', start: 'top 85%', toggleActions: 'play none none reverse' },
      scale: 0, opacity: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)', stagger: 0.15
    });

    // Creative Toolkit - heading only (items handled by jas-ac)
    gsap.from('.toolkit h2', {
      scrollTrigger: { trigger: '.toolkit h2', start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });

    // Why Work With Me - heading only (cards handled by jas-ac)
    gsap.from('.why h2', {
      scrollTrigger: { trigger: '.why h2', start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });

    // Contact section
    gsap.from('.contact h2', {
      scrollTrigger: { trigger: '.contact h2', start: 'top 80%', toggleActions: 'play none none reverse' },
      y: 60, opacity: 0, duration: 1, ease: 'power3.out'
    });
    gsap.from('.contact p', {
      scrollTrigger: { trigger: '.contact p', start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 30, opacity: 0, duration: 0.8, ease: 'power3.out'
    });
    gsap.from('.contact .btn', {
      scrollTrigger: { trigger: '.contact .btn', start: 'top 85%', toggleActions: 'play none none reverse' },
      y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15
    });

    // Parallax effects
    gsap.to('.hero-bg', {
      yPercent: 30, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.float-1', {
      yPercent: 20, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
    gsap.to('.float-2', {
      yPercent: -15, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
  }

  // -------------------------------------------------------------------------
  // 5. ANIMATEDCONTENT (jas-ac) INTERSECTIONOBSERVER
  //    Handles: .service-card, .portfolio-card, .toolkit-item, .why-card, .workflow-step
  // -------------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    const distance = 100;
    const duration = 0.8;
    const threshold = 0.1;
    const staggerDelay = 0.08;

    const sections = document.querySelectorAll('[data-jas-ac]');
    if (sections.length > 0) {
      const animatedSections = new Set();

      const observer = new IntersectionObserver(function(entries, obs) {
        entries.forEach(function(entry) {
          const selector = entry.target.dataset.jasAc;
          if (!selector) return;

          const elements = entry.target.querySelectorAll(selector);
          if (elements.length === 0) return;

          if (entry.isIntersecting) {
            if (animatedSections.has(entry.target)) return;
            animatedSections.add(entry.target);

            elements.forEach(function(el, index) {
              el.classList.add('jas-ac-hidden');
              el.offsetHeight; // force reflow
              setTimeout(function() {
                el.classList.remove('jas-ac-hidden');
                el.classList.add('jas-ac-visible');
              }, index * staggerDelay * 1000);
            });

            setTimeout(function() { obs.unobserve(entry.target); }, duration * 1000);
          }
        });
      }, { threshold: threshold });

      sections.forEach(function(section) {
        const selector = section.dataset.jasAc;
        if (selector) observer.observe(section);
      });
    }
  }

  // -------------------------------------------------------------------------
  // 6. STATISTICS COUNTER ANIMATION (IntersectionObserver)
  // -------------------------------------------------------------------------
  const countFromZero = (element, target, suffix = '') => {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = Math.floor(current) + suffix;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current) + suffix;
      }
    }, 15);
  };

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statItems = entry.target.querySelectorAll('.stat-item');
        statItems.forEach((item, index) => {
          const statNumber = item.querySelector('.stat-number span');
          if (statNumber) {
            const dataStat = item.dataset.stat;
            let target = 0, suffix = '';
            if (dataStat === 'projects') { target = 50; suffix = '+'; }
            else if (dataStat === 'services') { target = 8; }
            else if (dataStat === 'tools') { target = 5; }
            if (!statNumber.dataset.animated) {
              statNumber.dataset.animated = 'true';
              setTimeout(() => countFromZero(statNumber, target, suffix), index * 200);
            }
          }
        });
        statObserver.unobserve(entry.target);
      });
    });
  }, { threshold: 0.3 });

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) statObserver.observe(statsSection);

  // -------------------------------------------------------------------------
  // 7. NAVIGATION BACKGROUND ON SCROLL
  // -------------------------------------------------------------------------
  const nav = document.querySelector('nav');
  function updateNav() {
    if (window.scrollY > 50) {
      nav.style.background = 'rgba(16, 24, 43, 0.8)';
      nav.style.backdropFilter = 'blur(10px)';
    } else {
      nav.style.background = 'transparent';
      nav.style.backdropFilter = 'none';
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // -------------------------------------------------------------------------
  // 8. SMOOTH SCROLL FOR NAV LINKS (using Lenis)
  // -------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target && window.lenis) {
        window.lenis.scrollTo(target, { offset: 0 });
      } else if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // -------------------------------------------------------------------------
  // 9. PORTFOLIO FILTERS
  // -------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');

        if (filter === 'all' || filter === category) {
          card.style.display = 'block';
          card.classList.remove('jas-ac-hidden');
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          card.classList.add('jas-ac-hidden');
          card.classList.remove('jas-ac-visible');
          setTimeout(() => { card.style.display = 'none'; }, 300);
        }
      });
    });
  });

  // -------------------------------------------------------------------------
  // 10. MODAL FUNCTIONALITY
  // -------------------------------------------------------------------------
  const emailModal = document.getElementById('emailModal');
  const workWithMeBtns = document.querySelectorAll('.btn-primary[style*="width: 100%"]');

  workWithMeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      emailModal.classList.add('active');
    });
  });

  function closeEmailModal() {
    emailModal.classList.remove('active');
  }

  document.getElementById('emailModal').addEventListener('click', (e) => {
    if (e.target === emailModal || e.target.classList.contains('close-modal')) {
      closeEmailModal();
    }
  });

  // -------------------------------------------------------------------------
  // 11. COPY EMAIL FUNCTIONALITY
  // -------------------------------------------------------------------------
  const emailAddress = 'jashux404@gmail.com';

  const copyEmailBtn = document.querySelector('#contact .btn-secondary');
  copyEmailBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(emailAddress).then(() => {
      const originalText = copyEmailBtn.textContent;
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => { copyEmailBtn.textContent = originalText; }, 2000);
    });
  });

  const footerCopyBtn = document.querySelector('.footer-cta');
  if (footerCopyBtn) {
    footerCopyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      navigator.clipboard.writeText(emailAddress).then(() => {
        const originalText = footerCopyBtn.textContent;
        footerCopyBtn.textContent = 'Copied!';
        setTimeout(() => { footerCopyBtn.textContent = originalText; }, 2000);
      });
    });
  }

  // Send email (open mailto)
  window.sendEmail = function() {
    const email = document.querySelector('#emailModal input').value;
    if (email) {
      const mailtoLink = `mailto:jashux404@gmail.com?subject=Inquiry from Portfolio&body=Hello Jaswanth,${encodeURIComponent('%0A%0A')}I'm interested in your services...`;
      window.open(mailtoLink, '_blank');
      closeEmailModal();
    }
  };

  // -------------------------------------------------------------------------
  // 12. LINESPIRAL HEIGHT SYNC
  // -------------------------------------------------------------------------
  function updateLineSpiralHeight() {
    const root = document.getElementById('line-spiral-root');
    if (root) {
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        window.innerHeight
      );
      root.style.height = docHeight + 'px';
    }
  }

  const heightCheckInterval = setInterval(() => {
    const canvas = document.querySelector('.line-spiral-canvas');
    if (canvas && canvas.height > 1000) {
      clearInterval(heightCheckInterval);
      updateLineSpiralHeight();
      window.addEventListener('scroll', updateLineSpiralHeight, { passive: true });
      window.addEventListener('resize', updateLineSpiralHeight, { passive: true });
      const observer = new MutationObserver(updateLineSpiralHeight);
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }, 100);
  setTimeout(() => clearInterval(heightCheckInterval), 5000);

}); // END single DOMContentLoaded