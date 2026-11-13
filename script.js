/* ============================================================
   PRADEESHWAR S — PROFESSIONAL AI/ML & SOFTWARE PORTFOLIO
   JavaScript: Honeycomb Canvas | Custom Cursor | Reactive Effects
   ============================================================ */

/* ── PAGE INTRO LOADER ─────────────────────────────────────────────────
   Snappy HUD power-on sequence (~900ms) with instant skip on click/keypress.
————————————————————————————————————————————————————— */
(function initLoader() {
  const loader = document.getElementById('loader');
  const center = document.getElementById('loader-center');
  if (!loader || !center) return;

  let dismissed = false;
  function dismissLoader() {
    if (dismissed) return;
    dismissed = true;
    loader.classList.add('lb-exit');
    setTimeout(() => {
      try { loader.remove(); } catch (e) {}
      document.body.classList.add('page-loaded');
    }, 280);
  }

  // Instant skip on interaction
  loader.addEventListener('click', dismissLoader);
  document.addEventListener('keydown', dismissLoader, { once: true });
  document.addEventListener('touchstart', dismissLoader, { once: true, passive: true });

  // Swift automated timeline
  setTimeout(() => center.classList.add('img-in'), 120);
  setTimeout(() => center.classList.add('ring-in'), 280);
  setTimeout(() => center.classList.add('shrink-out'), 720);
  setTimeout(dismissLoader, 920);
})();

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. CUSTOM CURSOR (DESKTOP ONLY) ────────────────────────── */
  const cursorDot  = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const spotlight  = document.getElementById('cursor-spotlight');

  const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia('(hover: none)').matches;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX  = mouseX;
  let ringY  = mouseY;

  const lerpFactor = 0.14;

  if (!isTouch) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      if (cursorDot) {
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top  = mouseY + 'px';
      }
      ringX += (mouseX - ringX) * lerpFactor;
      ringY += (mouseY - ringY) * lerpFactor;
      if (cursorRing) {
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top  = ringY + 'px';
      }
      if (spotlight) {
        spotlight.style.left = mouseX + 'px';
        spotlight.style.top  = mouseY + 'px';
      }
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const interactiveEls = document.querySelectorAll(
      'a, button, .btn, .tab-btn, .filter-btn, .glass-card, .tag, .action-link, .action-btn, .contact-info a, .contact-copy-btn'
    );
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));
    document.addEventListener('mouseleave', () => {
      if (cursorDot)  cursorDot.style.opacity  = '0';
      if (cursorRing) cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      if (cursorDot)  cursorDot.style.opacity  = '1';
      if (cursorRing) cursorRing.style.opacity = '1';
    });
  } else {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorRing) cursorRing.style.display = 'none';
    if (spotlight) spotlight.style.display = 'none';
  }

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));
  document.addEventListener('mouseleave', () => {
    if (cursorDot)  cursorDot.style.opacity  = '0';
    if (cursorRing) cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    if (cursorDot)  cursorDot.style.opacity  = '1';
    if (cursorRing) cursorRing.style.opacity = '1';
  });


  /* ── 2. HONEYCOMB BACKGROUND ───────────────────────────────────────── */
  const canvas = document.getElementById('aurora-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      initHexGrid();
    });

    const hexRadius = 40;
    const hexWidth = Math.sqrt(3) * hexRadius;
    const hexHeight = 2 * hexRadius;
    const yOffset = hexHeight * 0.75;
    let hexagons = [];

    class Hexagon {
      constructor(x, y, row, col) {
        this.x = x;
        this.y = y;
        this.row = row;
        this.col = col;
        this.baseOpacity = Math.random() * 0.1;
        this.pulseSpeed = 0.005 + Math.random() * 0.01;
        this.phase = Math.random() * Math.PI * 2;
        this.floatSpeed = 0.5 + Math.random() * 1;
        this.floatOffset = Math.random() * Math.PI * 2;
      }

      draw(ctx, time) {
        const opacity = this.baseOpacity + (Math.sin(time * this.pulseSpeed + this.phase) * 0.08);
        if (opacity <= 0.01) return;

        const currentY = this.y + Math.sin(time * 0.002 * this.floatSpeed + this.floatOffset) * 10;

        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
          const angle = (Math.PI / 3) * i - (Math.PI / 6);
          const px = this.x + hexRadius * Math.cos(angle);
          const py = currentY + hexRadius * Math.sin(angle);
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();

        ctx.strokeStyle = `rgba(0, 243, 255, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (opacity > 0.15) {
            ctx.fillStyle = `rgba(0, 102, 255, ${opacity * 0.2})`;
            ctx.fill();
        }
      }
    }

    function initHexGrid() {
      hexagons = [];
      const cols = Math.ceil(W / hexWidth) + 1;
      const rows = Math.ceil(H / yOffset) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          let x = col * hexWidth;
          let y = row * yOffset;
          if (row % 2 !== 0) {
            x += hexWidth / 2;
          }
          if (Math.random() > 0.3) {
             hexagons.push(new Hexagon(x, y, row, col));
          }
        }
      }
    }

    initHexGrid();

    function drawHoneycomb(time) {
      ctx.clearRect(0, 0, W, H);
      hexagons.forEach(hex => hex.draw(ctx, time));
      requestAnimationFrame(drawHoneycomb);
    }

    requestAnimationFrame(drawHoneycomb);
  }


  /* ── 3. NAVBAR SCROLL EFFECT & MOBILE MENU ──────────────────── */
  const navbar = document.querySelector('.navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu');
  const navLinksContainer = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  if (mobileMenuBtn && navLinksContainer) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
    });

    const links = navLinksContainer.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('active');
      });
    });
  }


  /* ── 4. SCROLLSPY (Active Nav Highlight) ─────────────────────── */
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('.scroll-section');

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const id = entry.target.getAttribute('id');
        const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (activeLink) {
          activeLink.classList.add('active');
          if (window.innerWidth <= 850) {
            activeLink.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }
        }
      }
    });
  }, {
    root: null,
    rootMargin: '-40% 0px -60% 0px',
    threshold: 0
  });

  sections.forEach(s => scrollObserver.observe(s));


  /* ── 5. SCROLL REVEAL ANIMATIONS ────────────────────────────── */
  const animItems = document.querySelectorAll('.animate-item:not(#projects-grid .project-card)');

  animItems.forEach(item => {
    item.style.opacity   = '0';
    item.style.transform = 'translateY(28px)';
    item.style.transition = 'none';
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.transition =
            'opacity 0.6s cubic-bezier(0.16,1,0.3,1), transform 0.6s cubic-bezier(0.16,1,0.3,1)';
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.08
  });

  setTimeout(() => animItems.forEach(item => revealObserver.observe(item)), 400);


  /* ── 6. CARD MOUSE-REACTIVE GLOW ────────────────────────────── */
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });


  /* ── 7. MAGNETIC BUTTON EFFECT ───────────────────────────────── */
  document.querySelectorAll('.btn, .tab-btn, .filter-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const dx   = (e.clientX - (rect.left + rect.width  / 2)) * 0.25;
      const dy   = (e.clientY - (rect.top  + rect.height / 2)) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });


  /* ── 8. TAG RIPPLE CLICK EFFECT ──────────────────────────────── */
  document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', e => {
      const ripple = document.createElement('span');
      const rect   = tag.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute; border-radius:50%; pointer-events:none;
        width:${size}px; height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        background:rgba(255,255,255,0.22);
        transform:scale(0); animation:rippleAnim 0.5s ease forwards;
      `;
      tag.style.position = 'relative';
      tag.style.overflow = 'hidden';
      tag.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `@keyframes rippleAnim { to { transform:scale(2.5); opacity:0; } }`;
  document.head.appendChild(rippleStyle);


  /* ── 9. HERO TYPING EFFECT ───────────────────────────────────── */
  const subtitle = document.querySelector('.hero .subtitle');
  if (subtitle) {
    const roles = [
      'AI/ML Developer',
      'Software Engineer',
      'GenAI & RAG Specialist',
      'Full Stack Builder'
    ];
    let roleIdx = 0, charIdx = 0, deleting = false;

    function typeRole() {
      const current = roles[roleIdx];
      if (!deleting && charIdx <= current.length) {
        subtitle.textContent = current.substring(0, charIdx) + (charIdx < current.length ? '|' : ' ▌');
        charIdx++;
        setTimeout(typeRole, charIdx === current.length + 1 ? 1600 : 70);
      } else if (deleting && charIdx >= 0) {
        subtitle.textContent = current.substring(0, charIdx) + '|';
        charIdx--;
        setTimeout(typeRole, 40);
      } else if (!deleting) {
        deleting = true;
        setTimeout(typeRole, 800);
      } else {
        deleting = false; charIdx = 0;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(typeRole, 300);
      }
    }
    setTimeout(typeRole, 1200);
  }


  /* ── 10. PINNED 3D PROJECT SHOWCASE & FILTERS ─────────────────── */
  const wrapper = document.getElementById('pinned-projects-wrapper');
  const sticky = document.getElementById('pinned-projects-sticky');
  const track = document.getElementById('projects-grid');
  const stage = document.getElementById('projects-3d-stage');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects-grid .project-card');
  const prevBtn = document.getElementById('proj-prev-btn');
  const nextBtn = document.getElementById('proj-next-btn');
  const currentNumEl = document.getElementById('proj-current-num');
  const totalNumEl = document.getElementById('proj-total-num');
  const progressFill = document.getElementById('proj-progress-fill');

  function getVisibleCards() {
    return Array.from(projectCards).filter(c => c.style.display !== 'none');
  }

  function isDesktop() {
    return window.innerWidth > 768;
  }

  function updateWrapperHeight() {
    const visibleCards = getVisibleCards();
    const count = visibleCards.length;
    if (totalNumEl) {
      totalNumEl.textContent = count < 10 ? `0${count}` : `${count}`;
    }

    if (!isDesktop() || !wrapper) {
      if (wrapper) {
        wrapper.style.minHeight = 'auto';
        wrapper.style.height = 'auto';
      }
      if (sticky) {
        sticky.classList.remove('is-pinned', 'is-scrolled-past');
        sticky.style.position = 'relative';
        sticky.style.top = '0';
      }
      if (track) track.style.transform = '';
      return;
    }

    // Each project card takes ~85vh of scroll travel + 1 viewport buffer
    const scrollPerCard = window.innerHeight * 0.85;
    const totalHeight = Math.max(1, count - 1) * scrollPerCard + window.innerHeight;
    wrapper.style.minHeight = `${totalHeight}px`;
    wrapper.style.height = `${totalHeight}px`;
  }

  function getCardStep() {
    const visibleCards = getVisibleCards();
    if (visibleCards.length < 2) {
      return visibleCards[0] ? visibleCards[0].offsetWidth + 40 : 1020;
    }
    return visibleCards[1].offsetLeft - visibleCards[0].offsetLeft;
  }

  function updateActiveCard(activeIdx, visibleCards) {
    const count = visibleCards.length;
    if (currentNumEl) {
      const displayIdx = Math.min(count, Math.max(1, activeIdx + 1));
      currentNumEl.textContent = displayIdx < 10 ? `0${displayIdx}` : `${displayIdx}`;
    }
    visibleCards.forEach((card, idx) => {
      if (idx === activeIdx) {
        card.classList.add('is-active-project');
      } else {
        card.classList.remove('is-active-project');
      }
    });
  }

  let ticking = false;

  function updateShowcase() {
    if (!track) return;
    const visibleCards = getVisibleCards();
    const count = visibleCards.length;
    if (count === 0) return;

    if (!isDesktop()) {
      // Mobile native horizontal scroll tracking
      const scrollLeft = track.scrollLeft;
      const maxScroll = track.scrollWidth - track.clientWidth;
      const pct = maxScroll > 0 ? (scrollLeft / maxScroll) : 0;
      let activeIdx = 0;
      visibleCards.forEach((card, idx) => {
        if (scrollLeft >= card.offsetLeft - 140) {
          activeIdx = idx;
        }
      });
      updateActiveCard(activeIdx, visibleCards);
      if (progressFill) {
        progressFill.style.width = `${Math.min(100, Math.max(10, pct * 100))}%`;
      }
      return;
    }

    // Desktop Pinned Scroll
    if (!wrapper || !sticky) return;
    const wrapperRect = wrapper.getBoundingClientRect();
    const stickyTop = 4.2 * 16; // 4.2rem navbar offset (~67px)
    const scrollableDistance = wrapper.offsetHeight - window.innerHeight;
    const scrolledDistance = stickyTop - wrapperRect.top;

    if (scrolledDistance < 0) {
      // 1. BEFORE REACHING PINNED SECTION: sits at top of wrapper
      sticky.classList.remove('is-pinned', 'is-scrolled-past');
      sticky.style.position = 'relative';
      sticky.style.top = '0';
      sticky.style.left = '0';
      sticky.style.width = '100vw';
      track.style.transform = 'translateX(0px)';
      updateActiveCard(0, visibleCards);
      if (progressFill) progressFill.style.width = `${(1 / count) * 100}%`;
    } else if (scrolledDistance <= scrollableDistance) {
      // 2. ACTIVE PINNED STATE: PHYSICALLY LOCKED TO VIEWPORT (NO VERTICAL SCROLL)
      sticky.classList.add('is-pinned');
      sticky.classList.remove('is-scrolled-past');
      sticky.style.position = 'fixed';
      sticky.style.top = `${stickyTop}px`;
      sticky.style.left = '0';
      sticky.style.width = '100vw';
      sticky.style.zIndex = '60';

      const progress = scrollableDistance > 0 ? (scrolledDistance / scrollableDistance) : 0;
      const step = getCardStep();
      const maxScrollX = Math.max(0, (count - 1) * step);
      const currentTranslateX = progress * maxScrollX;
      track.style.transform = `translateX(-${currentTranslateX}px)`;

      const activeIdx = Math.min(count - 1, Math.max(0, Math.round(progress * (count - 1))));
      updateActiveCard(activeIdx, visibleCards);

      if (progressFill) {
        progressFill.style.width = `${Math.min(100, Math.max(8, progress * 100))}%`;
      }
    } else {
      // 3. FINISHED ALL 9 PROJECTS: ANCHORED AT BOTTOM OF WRAPPER, VERTICAL SCROLL RESUMES
      sticky.classList.remove('is-pinned');
      sticky.classList.add('is-scrolled-past');
      sticky.style.position = 'absolute';
      sticky.style.top = `${scrollableDistance}px`;
      sticky.style.left = '0';
      sticky.style.width = '100vw';
      sticky.style.zIndex = '60';

      const step = getCardStep();
      const maxScrollX = Math.max(0, (count - 1) * step);
      track.style.transform = `translateX(-${maxScrollX}px)`;
      updateActiveCard(count - 1, visibleCards);

      if (progressFill) {
        progressFill.style.width = '100%';
      }
    }
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateShowcase();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    updateWrapperHeight();
    updateShowcase();
  });

  // Direct Arrow Navigation (smooth window scroll or mobile track scroll)
  function scrollToIndex(targetIdx) {
    const visibleCards = getVisibleCards();
    const count = visibleCards.length;
    if (count === 0) return;
    const clampedIdx = Math.max(0, Math.min(count - 1, targetIdx));

    if (!isDesktop()) {
      const targetCard = visibleCards[clampedIdx];
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
      return;
    }

    if (!wrapper) return;
    const scrollableDistance = wrapper.offsetHeight - window.innerHeight;
    const targetProgress = count > 1 ? clampedIdx / (count - 1) : 0;
    const rect = wrapper.getBoundingClientRect();
    const wrapperDocTop = rect.top + window.scrollY;
    const stickyTop = 4.2 * 16;
    const targetScrollY = wrapperDocTop - stickyTop + (targetProgress * scrollableDistance);

    window.scrollTo({
      top: targetScrollY,
      behavior: 'smooth'
    });
  }

  function getActiveIndex() {
    const text = currentNumEl ? currentNumEl.textContent : '1';
    return Math.max(0, parseInt(text, 10) - 1);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      scrollToIndex(getActiveIndex() - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      scrollToIndex(getActiveIndex() + 1);
    });
  }

  // Wheel Assist while inside the pinned projects showcase
  if (sticky) {
    sticky.addEventListener('wheel', (e) => {
      if (!isDesktop() || !wrapper) return;
      const wrapperRect = wrapper.getBoundingClientRect();
      const stickyTop = 4.2 * 16;
      const scrollableDistance = wrapper.offsetHeight - window.innerHeight;
      const scrolledDistance = stickyTop - wrapperRect.top;

      // When pinned or at the boundary:
      if (scrolledDistance >= -5 && scrolledDistance <= scrollableDistance + 5) {
        // At the very end scrolling down: let natural page scroll continue down into achievements
        if (scrolledDistance >= scrollableDistance - 5 && e.deltaY > 0) return;
        // At the very start scrolling up: let natural page scroll continue up to architecture lab
        if (scrolledDistance <= 5 && e.deltaY < 0) return;

        // Drive the window scroll smoothly to advance the pinned horizontal track
        e.preventDefault();
        window.scrollBy({ top: e.deltaY * 0.9, behavior: 'auto' });
      }
    }, { passive: false });
  }

  // Drag to scroll on desktop
  let isDragging = false;
  let dragStartX = 0;
  let dragStartScrollY = 0;

  if (track) {
    track.addEventListener('mousedown', (e) => {
      if (!isDesktop()) return;
      if (e.target.closest('a, button, input')) return;
      isDragging = true;
      dragStartX = e.pageX;
      dragStartScrollY = window.scrollY;
      track.style.cursor = 'grabbing';
      track.style.userSelect = 'none';
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        track.style.cursor = '';
        track.style.userSelect = '';
      }
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const diffX = e.pageX - dragStartX;
      window.scrollTo({
        top: dragStartScrollY - diffX * 1.5,
        behavior: 'auto'
      });
    });
  }

  // Keyboard navigation when projects are in view
  window.addEventListener('keydown', (e) => {
    if (!wrapper) return;
    const rect = wrapper.getBoundingClientRect();
    const isInView = rect.top <= window.innerHeight && rect.bottom >= 0;
    if (!isInView) return;

    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      if (rect.top <= 100 && rect.bottom >= window.innerHeight) {
        const cur = getActiveIndex();
        const total = getVisibleCards().length;
        if (cur < total - 1) {
          e.preventDefault();
          scrollToIndex(cur + 1);
        }
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      if (rect.top <= 100 && rect.bottom >= window.innerHeight) {
        const cur = getActiveIndex();
        if (cur > 0) {
          e.preventDefault();
          scrollToIndex(cur - 1);
        }
      }
    }
  });

  // Mobile horizontal scroll listener
  if (track) {
    track.addEventListener('scroll', () => {
      if (!isDesktop()) {
        updateShowcase();
      }
    }, { passive: true });
  }

  // Filter Buttons Logic
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || category.includes(filterValue)) {
          card.style.display = '';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.classList.remove('is-active-project');
          card.style.display = 'none';
        }
      });

      updateWrapperHeight();
      scrollToIndex(0);
      setTimeout(updateShowcase, 60);
    });
  });

  // 3D Card Hover Perspective (Only active card tilts on desktop)
  if (!isTouch) {
    projectCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        if (!card.classList.contains('is-active-project') && isDesktop()) return;
        const rect = card.getBoundingClientRect();
        const cardX = e.clientX - rect.left;
        const cardY = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const deltaX = (cardX - centerX) / centerX;
        const deltaY = (cardY - centerY) / centerY;

        const rotX = -deltaY * 6;
        const rotY = deltaX * 8;

        card.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(10px) scale3d(1.02, 1.02, 1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        if (card.classList.contains('is-active-project')) {
          card.style.transform = 'scale(1) translateZ(0)';
        } else {
          card.style.transform = '';
        }
      });
    });
  }

  // Initial setup call
  updateWrapperHeight();
  updateShowcase();


  /* ── 11. STATS COUNTER ANIMATION ────────────────────────────── */
  const statValues = document.querySelectorAll('.stat span');
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el  = entry.target;
      const raw = el.textContent.trim();
      const num = parseFloat(raw);
      if (isNaN(num)) return;
      const isFloat   = raw.includes('.');
      const suffix    = raw.replace(/[\d.]/g, '');
      const dur       = 1200;
      const startTime = performance.now();
      function animate(now) {
        const p = Math.min((now - startTime) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (isFloat ? (num * eased).toFixed(1) : Math.round(num * eased)) + suffix;
        if (p < 1) requestAnimationFrame(animate);
      }
      requestAnimationFrame(animate);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });

  statValues.forEach(v => counterObserver.observe(v));


  /* ── 12. IMAGE LIGHTBOX ──────────────────────────────────────── */
  const lbOverlay  = document.getElementById('lightbox-overlay');
  const lbImg      = document.getElementById('lightbox-img');
  const lbCaption  = document.getElementById('lightbox-caption');
  const lbBackBtn  = document.getElementById('lightbox-back-btn');

  let lbCloseTimer = null;
  const CLOSE_DURATION = 380;

  function openLightbox(src, alt) {
    if (!lbImg || !lbOverlay) return;
    lbImg.src = src;
    lbImg.alt = alt || 'Certificate preview';
    if (lbCaption) lbCaption.textContent = alt || 'Preview';

    document.body.classList.add('lb-open');
    lbOverlay.classList.remove('closing');
    lbOverlay.classList.add('open');
  }

  function closeLightbox() {
    if (lbCloseTimer || !lbOverlay) return;
    lbOverlay.classList.add('closing');
    lbOverlay.classList.remove('open');
    document.body.classList.remove('lb-open');

    lbCloseTimer = setTimeout(() => {
      lbOverlay.classList.remove('closing');
      if (lbImg) lbImg.src = '';
      if (lbCaption) lbCaption.textContent = '';
      lbCloseTimer = null;
    }, CLOSE_DURATION);
  }

  document.querySelectorAll('.dummy-img-wide').forEach(wrap => {
    wrap.addEventListener('click', () => {
      const img = wrap.querySelector('img');
      if (img) openLightbox(img.src, img.alt);
    });
  });

  document.querySelectorAll('.lightbox-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const src = link.getAttribute('data-img');
      const alt = link.getAttribute('data-alt') || '';
      if (src) openLightbox(src, alt);
    });
  });

  if (lbBackBtn) lbBackBtn.addEventListener('click', closeLightbox);

  if (lbOverlay) {
    lbOverlay.addEventListener('click', e => {
      if (e.target === lbOverlay) closeLightbox();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lbOverlay && lbOverlay.classList.contains('open')) {
      closeLightbox();
    }
  });


  /* ── 13. HUD TOAST & 1-CLICK COPY ──────────────────────────── */
  const hudToast = document.getElementById('hud-toast');
  let toastTimer = null;

  function showToast(message, icon = 'fa-check-circle') {
    if (!hudToast) return;
    clearTimeout(toastTimer);
    hudToast.innerHTML = `<i class="fas ${icon}" style="color: #00ff9d;"></i> ${message}`;
    hudToast.classList.add('visible');
    toastTimer = setTimeout(() => {
      hudToast.classList.remove('visible');
    }, 2400);
  }

  function copyText(text, label) {
    const successMsg = label || `Copied: ${text}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
      }).catch(() => {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Could not copy', 'fa-times-circle');
    }
    document.body.removeChild(ta);
  }

  document.querySelectorAll('.contact-copy-btn, .contact-copy-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const text = btn.getAttribute('data-copy');
      if (text) {
        if (btn.classList.contains('contact-copy-btn')) {
          e.preventDefault();
        }
        copyText(text, `Copied to clipboard: ${text}`);
      }
    });
  });


  /* ── 14. INTERACTIVE ARCHITECTURE & ALGORITHM LAB ─────────── */
  const labTabs = document.querySelectorAll('.lab-tab-btn');
  const labPanels = {
    rag: document.getElementById('lab-panel-rag'),
    sdas: document.getElementById('lab-panel-sdas'),
    score: document.getElementById('lab-panel-score')
  };

  function activateLabTab(tabKey) {
    labTabs.forEach(t => {
      t.classList.toggle('active', t.getAttribute('data-lab') === tabKey);
    });
    Object.keys(labPanels).forEach(k => {
      if (labPanels[k]) {
        labPanels[k].classList.toggle('active', k === tabKey);
      }
    });
  }

  labTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-lab');
      activateLabTab(target);
    });
  });

  // PRAVIX RAG Simulator Logic
  const ragSlider = document.getElementById('lab-rag-slider');
  const ragCandidatesText = document.getElementById('lab-rag-candidates');
  const ragSavingsText = document.getElementById('lab-rag-savings');
  const tierValCache = document.getElementById('tier-val-cache');
  const tierValSolver = document.getElementById('tier-val-solver');
  const tierValRag = document.getElementById('tier-val-rag');
  const tierValLlm = document.getElementById('tier-val-llm');

  function updateRAGSim(candidates) {
    const num = parseInt(candidates, 10);
    if (ragCandidatesText) {
      ragCandidatesText.textContent = `${num.toLocaleString()} candidates / day`;
    }
    const callsPerMonth = num * 25 * 30; // 25 technical queries per mock session
    const pureLLMCost = callsPerMonth * 0.0035;
    const pravixCost = pureLLMCost * 0.292;
    const savings = pureLLMCost - pravixCost;
    if (ragSavingsText) {
      ragSavingsText.textContent = `$${Math.round(savings).toLocaleString()}`;
    }

    const cachePct = Math.min(38, Math.round(20 + (num / 120)));
    const solverPct = Math.min(48, Math.round(35 + (num / 200)));
    const ragPct = 20;
    const llmPct = Math.max(4, 100 - cachePct - solverPct - ragPct);

    if (tierValCache) tierValCache.textContent = `${cachePct}%`;
    if (tierValSolver) tierValSolver.textContent = `${solverPct}%`;
    if (tierValRag) tierValRag.textContent = `${ragPct}%`;
    if (tierValLlm) tierValLlm.textContent = `${llmPct}%`;
  }

  if (ragSlider) {
    ragSlider.addEventListener('input', (e) => {
      updateRAGSim(e.target.value);
    });
  }

  // SDAS Benchmark Controls
  const sdasProfileBtns = document.querySelectorAll('.sdas-profile-btn');
  const sdasValFcfs = document.getElementById('sdas-val-fcfs');
  const sdasBarFcfs = document.getElementById('sdas-bar-fcfs');
  const sdasValRr   = document.getElementById('sdas-val-rr');
  const sdasBarRr   = document.getElementById('sdas-bar-rr');
  const sdasValSjf  = document.getElementById('sdas-val-sjf');
  const sdasBarSjf  = document.getElementById('sdas-bar-sjf');
  const sdasValSdas = document.getElementById('sdas-val-sdas');
  const sdasBarSdas = document.getElementById('sdas-bar-sdas');

  function setSDASProfile(profile) {
    sdasProfileBtns.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-profile') === profile);
    });
    if (profile === 'poisson') {
      if (sdasValFcfs) sdasValFcfs.textContent = '52.4 ms wait';
      if (sdasBarFcfs) sdasBarFcfs.style.width = '88%';
      if (sdasValRr)   sdasValRr.textContent   = '34.8 ms wait';
      if (sdasBarRr)   sdasBarRr.style.width   = '58%';
      if (sdasValSjf)  sdasValSjf.textContent  = '29.1 ms wait';
      if (sdasBarSjf)  sdasBarSjf.style.width  = '48%';
      if (sdasValSdas) sdasValSdas.textContent = '16.4 ms wait (-43%)';
      if (sdasBarSdas) sdasBarSdas.style.width = '27%';
    } else {
      if (sdasValFcfs) sdasValFcfs.textContent = '118.2 ms wait';
      if (sdasBarFcfs) sdasBarFcfs.style.width = '98%';
      if (sdasValRr)   sdasValRr.textContent   = '62.4 ms wait';
      if (sdasBarRr)   sdasBarRr.style.width   = '55%';
      if (sdasValSjf)  sdasValSjf.textContent  = '49.0 ms wait';
      if (sdasBarSjf)  sdasBarSjf.style.width  = '42%';
      if (sdasValSdas) sdasValSdas.textContent = '24.1 ms wait (-51%)';
      if (sdasBarSdas) sdasBarSdas.style.width = '21%';
    }
  }

  sdasProfileBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const p = btn.getAttribute('data-profile');
      setSDASProfile(p);
    });
  });

  // Direct trigger buttons from project cards
  document.querySelectorAll('.launch-lab-rag').forEach(btn => {
    btn.addEventListener('click', () => {
      activateLabTab('rag');
    });
  });
  document.querySelectorAll('.launch-lab-sdas').forEach(btn => {
    btn.addEventListener('click', () => {
      activateLabTab('sdas');
    });
  });

});