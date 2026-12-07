// Istiyak Bhangar Wala — Lightweight Static Interaction Script
// Progressive enhancement: page content & FAQs remain visible & accessible even if JS is unavailable.

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Sticky Header Scroll State
  const header = document.querySelector('[data-site-header]');
  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  // 2. Accessible Mobile Navigation Drawer
  const menuBtn = document.querySelector('[data-mobile-menu-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-nav-drawer]');
  if (menuBtn && mobileDrawer) {
    const setMenuOpen = (open) => {
      menuBtn.setAttribute('aria-expanded', String(open));
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        menuBtn.focus();
      }
    });
  }

  // 3. IntersectionObserver Scroll-Reveal Animations
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));

      // Safety fallback: ensure nothing stays hidden after 2.5s
      window.setTimeout(() => {
        revealEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight + 120) {
            el.classList.add('is-revealed');
          }
        });
      }, 600);
    }
  }

  // 4. Single-Open Sequential Animated FAQ Accordion
  document.querySelectorAll('[data-faq-list]').forEach((faqList) => {
    const items = Array.from(faqList.querySelectorAll('[data-faq-item]'));
    let transitionLock = false;

    const closeItem = (item) => {
      const btn = item.querySelector('[data-faq-trigger]');
      item.classList.remove('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    };

    const openItem = (item) => {
      const btn = item.querySelector('[data-faq-trigger]');
      item.classList.add('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    };

    items.forEach((item) => {
      const btn = item.querySelector('[data-faq-trigger]');
      if (!btn) return;

      btn.addEventListener('click', () => {
        if (transitionLock) return;

        const isCurrentlyOpen = item.classList.contains('is-open');
        const otherOpen = items.find((other) => other !== item && other.classList.contains('is-open'));

        if (isCurrentlyOpen) {
          closeItem(item);
          return;
        }

        if (otherOpen) {
          closeItem(otherOpen);
          if (prefersReducedMotion) {
            openItem(item);
          } else {
            // Wait for previous FAQ to close before opening the selected FAQ
            transitionLock = true;
            window.setTimeout(() => {
              openItem(item);
              transitionLock = false;
            }, 260);
          }
        } else {
          openItem(item);
        }
      });
    });
  });

  // 5. Google-Style Testimonial Carousel
  document.querySelectorAll('[data-reviews-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('[data-reviews-track]');
    const cards = Array.from(carousel.querySelectorAll('[data-review-card]'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    const pauseBtn = carousel.querySelector('[data-carousel-pause]');
    const dotsWrap = carousel.querySelector('[data-carousel-dots]');
    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    let isPaused = prefersReducedMotion;
    let isHoverOrFocus = false;
    let timerId = null;

    const getVisibleCount = () => {
      const w = window.innerWidth;
      if (w <= 640) return 1;
      if (w <= 1024) return 2;
      return 3;
    };

    const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

    const updateDots = () => {
      if (!dotsWrap) return;
      const dots = Array.from(dotsWrap.querySelectorAll('button'));
      dots.forEach((dot, idx) => {
        const active = idx === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
    };

    const goTo = (index) => {
      const max = getMaxIndex();
      if (index > max) currentIndex = 0;
      else if (index < 0) currentIndex = max;
      else currentIndex = index;

      const firstCard = cards[0];
      const gap = 20;
      const stepWidth = firstCard.getBoundingClientRect().width + gap;
      track.style.transform = `translate3d(-${currentIndex * stepWidth}px, 0, 0)`;
      updateDots();
    };

    const buildDots = () => {
      if (!dotsWrap) return;
      const totalStops = getMaxIndex() + 1;
      dotsWrap.innerHTML = '';
      for (let i = 0; i < totalStops; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === currentIndex ? ' is-active' : '');
        dot.setAttribute('aria-label', `Show review group ${i + 1}`);
        dot.setAttribute('aria-pressed', String(i === currentIndex));
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      }
    };

    const startAuto = () => {
      if (timerId) window.clearInterval(timerId);
      if (isPaused || isHoverOrFocus) return;
      timerId = window.setInterval(() => goTo(currentIndex + 1), 4500);
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

    if (pauseBtn) {
      const syncPauseLabel = () => {
        pauseBtn.textContent = isPaused ? 'Resume' : 'Pause';
        pauseBtn.setAttribute('aria-pressed', String(isPaused));
      };
      syncPauseLabel();
      pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        syncPauseLabel();
        if (isPaused && timerId) window.clearInterval(timerId);
        else startAuto();
      });
    }

    carousel.addEventListener('mouseenter', () => {
      isHoverOrFocus = true;
      if (timerId) window.clearInterval(timerId);
    });
    carousel.addEventListener('mouseleave', () => {
      isHoverOrFocus = false;
      startAuto();
    });
    carousel.addEventListener('focusin', () => {
      isHoverOrFocus = true;
      if (timerId) window.clearInterval(timerId);
    });
    carousel.addEventListener('focusout', () => {
      isHoverOrFocus = false;
      startAuto();
    });

    // Touch Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;
    track.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    track.addEventListener(
      'touchend',
      (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 42) {
          goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );

    window.addEventListener('resize', () => {
      if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
      buildDots();
      goTo(currentIndex);
    });

    buildDots();
    goTo(0);
    startAuto();
  });

  // 6. Lazy Google Maps Loader
  const mapFrames = document.querySelectorAll('iframe[data-map-src]');
  if (mapFrames.length > 0) {
    const loadMap = (iframe) => {
      const src = iframe.getAttribute('data-map-src');
      if (src && !iframe.getAttribute('src')) {
        iframe.setAttribute('src', src);
      }
    };

    if ('IntersectionObserver' in window) {
      const mapObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              loadMap(entry.target);
              mapObserver.unobserve(entry.target);
            }
          });
        },
        { rootMargin: '240px 0px' }
      );
      mapFrames.forEach((f) => mapObserver.observe(f));
    } else {
      mapFrames.forEach(loadMap);
    }
  }
})();
