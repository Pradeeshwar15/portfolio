/* ==========================================================================
   PRADEESHWAR S — CYBER-MINIMALIST PORTFOLIO SCRIPT
   Inspired by Rishi Mistry's Portfolio Aesthetic (rishimistry.dev)
   Spring lanyard physics, 3D laptop unfolding, ambient canvas & UI telemetry
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. LOADER DISMISSAL ─────────────────────────────────────── */
  const loader = document.getElementById('loader');
  if (loader) {
    const dismissLoader = () => {
      loader.classList.add('loaded');
      setTimeout(() => loader.remove(), 600);
    };
    window.addEventListener('load', () => setTimeout(dismissLoader, 400));
    // Fallback: dismiss within 1.2s max so user never waits
    setTimeout(dismissLoader, 1200);
  }


  /* ── 2. HUD CUSTOM CURSOR ─────────────────────────────────────── */
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (!isTouch && cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    });

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    // Hover & click states
    document.querySelectorAll('a, button, input, .glass-panel, .lanyard-card, .tech-pill, .filter-tab').forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    window.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    window.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));
  }


  /* ── 3. AMBIENT CONSTELLATION CANVAS ─────────────────────────── */
  const canvas = document.getElementById('ambient-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(50, Math.floor(width / 30));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.15,
      });
    }

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16, 185, 129, ${p.alpha})`;
        ctx.fill();

        // Connect nearby nodes
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(16, 185, 129, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      requestAnimationFrame(drawParticles);
    };
    requestAnimationFrame(drawParticles);
  }


  /* ── 4. FLOATING NAVBAR SCROLL & ACTIVE TRACKING ─────────────── */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const sections = document.querySelectorAll('section[id]');
  const mobileMenuBtn = document.getElementById('mobile-menu');
  const navLinksContainer = document.getElementById('nav-links');

  // Mobile menu toggle
  if (mobileMenuBtn && navLinksContainer) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      navLinksContainer.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!navLinksContainer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        navLinksContainer.classList.remove('active');
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => navLinksContainer.classList.remove('active'));
    });
  }

  // Navbar background switch & Active Section highlight
  const onScroll = () => {
    const scrollY = window.scrollY;
    if (navbar) {
      if (scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 180;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (currentId) {
      navLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ── 5. FULL-SCREEN FLEXIBLE HANGING LANYARD ID CARD ENGINE ─── */
  const ceilingAnchor = document.getElementById('ceiling-anchor-node');
  const lanyardContainer = document.getElementById('lanyard-container');
  const idCard = document.getElementById('id-card');
  const lanyardPath = document.getElementById('lanyard-path');
  const clipCircle = document.getElementById('lanyard-clip-circle');

  if (idCard && lanyardPath && clipCircle) {
    let isDragging = false;
    let cardX = window.innerWidth * 0.78;
    let cardY = 220;
    let targetX = cardX;
    let targetY = cardY;
    let velX = 0;
    let velY = 0;
    let rotZ = 0;
    let isFlipped = false;

    // Pointer velocity tracking for fling/toss physics
    let lastPointerX = cardX;
    let lastPointerY = cardY;
    let pointerVx = 0;
    let pointerVy = 0;

    const cardInner = idCard.querySelector('.card-inner-3d');

    // Get exact anchor coordinate at top of browser viewport
    const getAnchorPoint = () => {
      if (ceilingAnchor) {
        const rect = ceilingAnchor.getBoundingClientRect();
        return { x: rect.left + rect.width / 2, y: rect.bottom };
      }
      return { x: window.innerWidth * 0.78, y: 0 };
    };

    // Calculate natural resting position based on hero layout
    const getRestPoint = () => {
      if (lanyardContainer) {
        const stageRect = lanyardContainer.getBoundingClientRect();
        return {
          x: stageRect.left + stageRect.width / 2,
          y: Math.max(100, Math.min(window.innerHeight - 340, stageRect.top + 160))
        };
      }
      return { x: window.innerWidth * 0.78, y: 220 };
    };

    // Initialize initial card position
    const initRest = getRestPoint();
    cardX = initRest.x;
    cardY = initRest.y;
    targetX = cardX;
    targetY = cardY;

    const updateLanyardPhysics = () => {
      const anchor = getAnchorPoint();
      const rest = getRestPoint();

      if (!isDragging) {
        // Multi-harmonic spring physics pulling back to resting equilibrium
        const springK = 0.055;
        const damping = 0.88;

        const forceX = (rest.x - cardX) * springK;
        const forceY = (rest.y - cardY) * springK;

        velX = (velX + forceX) * damping;
        velY = (velY + forceY) * damping;

        cardX += velX;
        cardY += velY;

        // Dynamic pendulum sway based on displacement and velocity
        rotZ = (velX * 0.85) + ((cardX - rest.x) * 0.05);
      } else {
        // Fluid screen-wide tracking with inertia easing
        cardX += (targetX - cardX) * 0.55;
        cardY += (targetY - cardY) * 0.55;

        // Natural tilt toward the pull direction
        rotZ = (cardX - anchor.x) * 0.035;
      }

      // Position card with 3D matrix (width is 260px, so offset by 130px to center on cursor)
      const renderX = cardX - 130;
      const renderY = cardY;
      idCard.style.transform = `translate3d(${renderX.toFixed(1)}px, ${renderY.toFixed(1)}px, 0px) rotateZ(${rotZ.toFixed(2)}deg)`;

      // Draw dynamic elastic cable from ceiling anchor to top center of card
      const cardClipX = cardX;
      const cardClipY = cardY + 12;

      // Natural cable curvature with sag
      const midX = (anchor.x + cardClipX) / 2;
      const sag = Math.min(60, Math.abs(cardClipX - anchor.x) * 0.15 + 15);
      const midY = (anchor.y + cardClipY) / 2 + sag;

      lanyardPath.setAttribute('d', `M ${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} Q ${midX.toFixed(1)},${midY.toFixed(1)} ${cardClipX.toFixed(1)},${cardClipY.toFixed(1)}`);
      clipCircle.setAttribute('cx', cardClipX.toFixed(1));
      clipCircle.setAttribute('cy', cardClipY.toFixed(1));

      requestAnimationFrame(updateLanyardPhysics);
    };

    // Mouse drag interaction (unconstrained screen-wide swipe)
    idCard.addEventListener('mousedown', (e) => {
      isDragging = true;
      targetX = e.clientX;
      targetY = e.clientY - 40;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      pointerVx = 0;
      pointerVy = 0;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      targetX = e.clientX;
      targetY = e.clientY - 40;

      // Track swipe velocity
      pointerVx = e.clientX - lastPointerX;
      pointerVy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        // Impart fling / toss momentum
        velX = Math.max(-25, Math.min(25, pointerVx * 0.75));
        velY = Math.max(-25, Math.min(25, pointerVy * 0.75));
      }
    });

    // Double-click energetic bounce & 3D card flip
    idCard.addEventListener('dblclick', () => {
      velY -= 32; // Energetic upward bounce
      isFlipped = !isFlipped;
      if (cardInner) {
        cardInner.classList.toggle('flipped', isFlipped);
      }
    });

    // Touch support for mobile devices
    idCard.addEventListener('touchstart', (e) => {
      isDragging = true;
      const touch = e.touches[0];
      targetX = touch.clientX;
      targetY = touch.clientY - 40;
      lastPointerX = touch.clientX;
      lastPointerY = touch.clientY;
      pointerVx = 0;
      pointerVy = 0;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const touch = e.touches[0];
      targetX = touch.clientX;
      targetY = touch.clientY - 40;

      pointerVx = touch.clientX - lastPointerX;
      pointerVy = touch.clientY - lastPointerY;
      lastPointerX = touch.clientX;
      lastPointerY = touch.clientY;
    }, { passive: true });

    window.addEventListener('touchend', () => {
      if (isDragging) {
        isDragging = false;
        velX = Math.max(-25, Math.min(25, pointerVx * 0.75));
        velY = Math.max(-25, Math.min(25, pointerVy * 0.75));
      }
    });

    // Scroll inertia on lanyard
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      if (!isDragging && Math.abs(delta) > 1) {
        velY += Math.max(-14, Math.min(14, delta * 0.35));
      }
    }, { passive: true });

    requestAnimationFrame(updateLanyardPhysics);
  }


  /* ── 6. 3D WORKSTATION (CLOSED -> OPEN MACBOOK PRO ON SCROLL) ─ */
  const laptopSection = document.getElementById('workstation');
  const laptopLid = document.getElementById('laptop-lid');

  if (laptopSection && laptopLid) {
    let currentProgress = 0;
    let targetProgress = 0;

    const handleLaptopScroll = () => {
      const rect = laptopSection.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Range: Starts completely closed (0) when section is entering from below
      // Reaches fully open (1.0 = 105deg) when section is centered
      const startTrigger = windowHeight * 0.88;
      const endTrigger = windowHeight * 0.18;

      targetProgress = (startTrigger - rect.top) / (startTrigger - endTrigger);
      targetProgress = Math.max(0, Math.min(1, targetProgress));
    };

    // Smooth physics scrub loop
    const animateLaptopHinge = () => {
      // Lerp for heavy, silky MacBook aluminum lid movement
      currentProgress += (targetProgress - currentProgress) * 0.1;

      // Closed lid is 0deg (Apple logo facing viewer)
      // Open lid reaches 105deg (revealing Liquid Retina LinkedIn display)
      const angle = currentProgress * 105;
      laptopLid.style.transform = `rotateX(${angle.toFixed(1)}deg)`;

      // Screen turns on and illuminates when lid lifts past 25deg
      if (angle > 25) {
        laptopLid.classList.add('screen-active');
      } else {
        laptopLid.classList.remove('screen-active');
      }

      requestAnimationFrame(animateLaptopHinge);
    };

    window.addEventListener('scroll', handleLaptopScroll, { passive: true });
    handleLaptopScroll();
    requestAnimationFrame(animateLaptopHinge);
  }


  /* ── 7. PROJECT FILTERING CONTROLLER ─────────────────────────── */
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.browser-project-card');
  const projCounter = document.getElementById('proj-counter');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      let visibleCount = 0;

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category') || '';
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'grid';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
          visibleCount++;
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(16px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });

      if (projCounter) {
        const total = projectCards.length;
        const countStr = visibleCount < 10 ? `0${visibleCount}` : `${visibleCount}`;
        const totalStr = total < 10 ? `0${total}` : `${total}`;
        projCounter.textContent = `${countStr} / ${totalStr} PRODUCTION BUILDS`;
      }
    });
  });


  /* ── 8. PILLARS TAB SELECTOR ─────────────────────────────────── */
  const pillarBtns = document.querySelectorAll('.pillar-tab-btn');
  const pillarContentDisplay = document.getElementById('pillar-content');

  const pillarData = {
    ai: {
      title: 'GenAI, RAG Architectures & Autonomous Agents',
      badge: 'CORE DISCIPLINE',
      desc: 'Architecting production-grade retrieval augmented generation engines, multi-tiered query routing, vector database indexing, and deterministic solver fallbacks with sub-5ms latencies.',
      tags: ['5-Tier Hybrid RAG', 'LangChain • LlamaIndex', 'Vector Search', 'Deterministic Solvers', 'Python • FastAPI'],
    },
    systems: {
      title: 'Operating Systems, Algorithms & CPU Scheduling',
      badge: 'LOW-LEVEL ARCHITECTURE',
      desc: 'Author of the SDAS CPU scheduling algorithm. Researching process queue optimization, reducing context-switch overheads by ~38%, and building memory-efficient native C/C++ simulations.',
      tags: ['SDAS CPU Scheduler', 'Context Switch Optimization', 'C / C++', 'POSIX Threads', 'Algorithmic Proofs'],
    },
    fullstack: {
      title: 'Modern Full-Stack & Low-Latency API Services',
      badge: 'HIGH-SCALE CRAFT',
      desc: 'Shipping enterprise ERP workflows and high-concurrency web services with Next.js 16, TypeScript, FastAPI microservices, and relational schema optimization.',
      tags: ['Next.js 16 • React', 'TypeScript', 'FastAPI • Flask', 'MySQL & Prisma ORM', 'Docker'],
    },
  };

  pillarBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pillarBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const pillarKey = btn.getAttribute('data-pillar');
      const data = pillarData[pillarKey];
      if (!data || !pillarContentDisplay) return;

      pillarContentDisplay.innerHTML = `
        <div class="pillar-panel active" style="opacity: 0; transform: translateY(8px); transition: all 0.3s ease;">
          <div class="pillar-panel-title">
            <h4>${data.title}</h4>
            <span class="core-discipline-tag font-mono">${data.badge}</span>
          </div>
          <p>${data.desc}</p>
          <div class="pillar-tags">
            ${data.tags.map((t) => `<span class="tag font-mono">&bull; ${t}</span>`).join('')}
          </div>
        </div>
      `;

      setTimeout(() => {
        const panel = pillarContentDisplay.querySelector('.pillar-panel');
        if (panel) {
          panel.style.opacity = '1';
          panel.style.transform = 'translateY(0)';
        }
      }, 30);
    });
  });


  /* ── 9. CLIPBOARD COPY TOAST ─────────────────────────────────── */
  const hudToast = document.getElementById('hud-toast');
  const toastMsg = document.getElementById('toast-msg');
  let toastTimer = null;

  const showToast = (message) => {
    if (!hudToast) return;
    if (toastMsg) toastMsg.textContent = message;
    hudToast.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => hudToast.classList.remove('active'), 2400);
  };

  // Copy email & phone buttons
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = copyEmailBtn.getAttribute('data-copy');
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email address copied to clipboard!');
      });
    });
  }

  const copyPhoneBtn = document.getElementById('copy-phone-btn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = copyPhoneBtn.getAttribute('data-copy');
      navigator.clipboard.writeText(phone).then(() => {
        showToast('Phone number copied to clipboard!');
      });
    });
  }

});
