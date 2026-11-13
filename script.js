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
  const animItems = document.querySelectorAll('.animate-item');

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


  /* ── 10. 3D HORIZONTAL CAROUSEL & PROJECT FILTERS ─────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projects-grid .project-card');
  const track = document.getElementById('projects-grid');
  const stage = document.getElementById('projects-3d-stage');
  const prevBtn = document.getElementById('proj-prev-btn');
  const nextBtn = document.getElementById('proj-next-btn');
  const currentNumEl = document.getElementById('proj-current-num');
  const totalNumEl = document.getElementById('proj-total-num');
  const progressFill = document.getElementById('proj-progress-fill');

  function getVisibleCards() {
    return Array.from(projectCards).filter(c => c.style.display !== 'none');
  }

  function updateCarouselState() {
    if (!track) return;
    const visibleCards = getVisibleCards();
    const total = visibleCards.length;
    if (totalNumEl) {
      totalNumEl.textContent = total < 10 ? `0${total}` : `${total}`;
    }

    const scrollLeft = track.scrollLeft;
    let activeIdx = 0;
    visibleCards.forEach((card, idx) => {
      const cardLeft = card.offsetLeft - track.offsetLeft;
      if (scrollLeft >= cardLeft - 180) {
        activeIdx = idx;
      }
    });

    if (currentNumEl) {
      const displayIdx = Math.min(total, activeIdx + 1);
      currentNumEl.textContent = displayIdx < 10 ? `0${displayIdx}` : `${displayIdx}`;
    }

    if (progressFill) {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const pct = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
      progressFill.style.width = `${Math.min(100, Math.max(10, pct))}%`;
    }
  }

  if (track) {
    track.addEventListener('scroll', updateCarouselState, { passive: true });

    // Arrow navigation
    const getScrollStep = () => {
      const firstCard = getVisibleCards()[0];
      return firstCard ? firstCard.offsetWidth + 28 : 480;
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -getScrollStep(), behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: getScrollStep(), behavior: 'smooth' });
      });
    }

    // Drag to scroll
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;

    track.addEventListener('mousedown', (e) => {
      if (e.target.closest('a, button, input')) return;
      isDown = true;
      track.classList.add('grabbing');
      startX = e.pageX - track.offsetLeft;
      scrollStart = track.scrollLeft;
    });

    window.addEventListener('mouseup', () => {
      if (isDown) {
        isDown = false;
        track.classList.remove('grabbing');
      }
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const walk = (x - startX) * 1.6;
      track.scrollLeft = scrollStart - walk;
    });

    // Gentle wheel assist
    if (stage) {
      stage.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && Math.abs(e.deltaY) > 10) {
          const atStart = track.scrollLeft <= 5 && e.deltaY < 0;
          const atEnd = track.scrollLeft >= (track.scrollWidth - track.clientWidth - 5) && e.deltaY > 0;
          if (!atStart && !atEnd) {
            e.preventDefault();
            track.scrollBy({ left: e.deltaY * 0.9, behavior: 'auto' });
          }
        }
      }, { passive: false });
    }
  }

  // Filter buttons logic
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
            card.style.transform = '';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });

      if (track) {
        setTimeout(() => {
          track.scrollTo({ left: 0, behavior: 'smooth' });
          updateCarouselState();
        }, 100);
      }
    });
  });

  // 3D Tilt Effect on Project Cards
  if (!isTouch) {
    projectCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const cardX = e.clientX - rect.left;
        const cardY = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const deltaX = (cardX - centerX) / centerX;
        const deltaY = (cardY - centerY) / centerY;

        const rotX = -deltaY * 8;
        const rotY = deltaX * 10;

        card.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(16px) scale3d(1.02, 1.02, 1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  updateCarouselState();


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