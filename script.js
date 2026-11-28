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


  /* ── 5. HERO-CONFINED INTERACTIVE HANGING LANYARD ID CARD ──── */
  const lanyardContainer = document.getElementById('lanyard-container');
  const idCard = document.getElementById('id-card');
  const lanyardPath = document.getElementById('lanyard-path');
  const clipCircle = document.getElementById('lanyard-clip-circle');

  if (lanyardContainer && idCard && lanyardPath && clipCircle) {
    let isDragging = false;
    let cardX = 0;
    let cardY = 130;
    let targetX = 0;
    let targetY = 130;
    let velX = 0;
    let velY = 0;
    let rotZ = 0;
    let isFlipped = false;

    // Velocity tracking for fling/toss momentum
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pointerVx = 0;
    let pointerVy = 0;

    const cardInner = idCard.querySelector('.card-inner-3d');

    const getStageDimensions = () => {
      const rect = lanyardContainer.getBoundingClientRect();
      return {
        width: rect.width || 340,
        height: rect.height || 500,
        left: rect.left,
        top: rect.top
      };
    };

    // Anchor at top-center of hero stage
    const getAnchorPoint = () => {
      const dim = getStageDimensions();
      return { x: dim.width / 2, y: 14 };
    };

    // Resting equilibrium point
    const getRestPoint = () => {
      const dim = getStageDimensions();
      return { x: dim.width / 2, y: 130 };
    };

    // Initialize positions
    const initialRest = getRestPoint();
    cardX = initialRest.x;
    cardY = initialRest.y;
    targetX = cardX;
    targetY = cardY;

    const updateLanyardPhysics = () => {
      const anchor = getAnchorPoint();
      const rest = getRestPoint();

      if (!isDragging) {
        // Multi-harmonic spring physics pulling toward resting equilibrium
        const springK = 0.065;
        const damping = 0.86;

        const forceX = (rest.x - cardX) * springK;
        const forceY = (rest.y - cardY) * springK;

        velX = (velX + forceX) * damping;
        velY = (velY + forceY) * damping;

        cardX += velX;
        cardY += velY;

        // Dynamic pendulum sway
        rotZ = (velX * 0.85) + ((cardX - rest.x) * 0.08);
      } else {
        // Fluid tracking with inertia easing
        cardX += (targetX - cardX) * 0.55;
        cardY += (targetY - cardY) * 0.55;

        // Natural tilt in direction of pull
        rotZ = (cardX - anchor.x) * 0.05;
      }

      // Position the card inside the hero container (card is width: 250px, so offset by 125px)
      const renderX = cardX - 125;
      const renderY = cardY;
      idCard.style.transform = `translate3d(${renderX.toFixed(1)}px, ${renderY.toFixed(1)}px, 0px) rotateZ(${rotZ.toFixed(2)}deg)`;

      // Draw dynamic elastic cable from ceiling bracket to clip slot on badge
      const cardClipX = cardX;
      const cardClipY = cardY + 10;

      const midX = (anchor.x + cardClipX) / 2;
      const sag = Math.min(45, Math.abs(cardClipX - anchor.x) * 0.15 + 10);
      const midY = (anchor.y + cardClipY) / 2 + sag;

      lanyardPath.setAttribute('d', `M ${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} Q ${midX.toFixed(1)},${midY.toFixed(1)} ${cardClipX.toFixed(1)},${cardClipY.toFixed(1)}`);
      clipCircle.setAttribute('cx', cardClipX.toFixed(1));
      clipCircle.setAttribute('cy', cardClipY.toFixed(1));

      requestAnimationFrame(updateLanyardPhysics);
    };

    // Pointer event helpers for consistent local coordinates
    const getLocalCoords = (clientX, clientY) => {
      const rect = lanyardContainer.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top
      };
    };

    // Mouse drag interactions
    idCard.addEventListener('mousedown', (e) => {
      isDragging = true;
      const coords = getLocalCoords(e.clientX, e.clientY);
      targetX = coords.x;
      targetY = coords.y - 30;
      lastPointerX = coords.x;
      lastPointerY = coords.y;
      pointerVx = 0;
      pointerVy = 0;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const coords = getLocalCoords(e.clientX, e.clientY);
      const dim = getStageDimensions();

      // Soft clamp within hero area with generous flexibility
      targetX = Math.max(-80, Math.min(dim.width + 80, coords.x));
      targetY = Math.max(50, Math.min(dim.height - 20, coords.y - 30));

      pointerVx = coords.x - lastPointerX;
      pointerVy = coords.y - lastPointerY;
      lastPointerX = coords.x;
      lastPointerY = coords.y;
    });

    window.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        // Impart fling/toss velocity momentum
        velX = Math.max(-25, Math.min(25, pointerVx * 0.8));
        velY = Math.max(-25, Math.min(25, pointerVy * 0.8));
      }
    });

    // Double-click energetic bounce & 3D card flip
    idCard.addEventListener('dblclick', () => {
      velY -= 28; // Energetic upward bounce
      isFlipped = !isFlipped;
      if (cardInner) {
        cardInner.classList.toggle('flipped', isFlipped);
      }
    });

    // Touch support for mobile devices
    idCard.addEventListener('touchstart', (e) => {
      isDragging = true;
      const touch = e.touches[0];
      const coords = getLocalCoords(touch.clientX, touch.clientY);
      targetX = coords.x;
      targetY = coords.y - 30;
      lastPointerX = coords.x;
      lastPointerY = coords.y;
      pointerVx = 0;
      pointerVy = 0;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const touch = e.touches[0];
      const coords = getLocalCoords(touch.clientX, touch.clientY);
      const dim = getStageDimensions();

      targetX = Math.max(-80, Math.min(dim.width + 80, coords.x));
      targetY = Math.max(50, Math.min(dim.height - 20, coords.y - 30));

      pointerVx = coords.x - lastPointerX;
      pointerVy = coords.y - lastPointerY;
      lastPointerX = coords.x;
      lastPointerY = coords.y;
    }, { passive: true });

    window.addEventListener('touchend', () => {
      if (isDragging) {
        isDragging = false;
        velX = Math.max(-25, Math.min(25, pointerVx * 0.8));
        velY = Math.max(-25, Math.min(25, pointerVy * 0.8));
      }
    });

    // Scroll inertia on lanyard while user is viewing hero
    let lastScrollY = window.scrollY;
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      if (!isDragging && Math.abs(delta) > 1 && window.scrollY < 600) {
        velY += Math.max(-12, Math.min(12, delta * 0.35));
      }
    }, { passive: true });

    requestAnimationFrame(updateLanyardPhysics);
  }


  /* ── 6. 3D WORKSTATION (STICKY SCROLL-PINNED UNFOLDING MACBOOK PRO) ─ */
  const laptopSection = document.getElementById('workstation');
  const laptopLid = document.getElementById('laptop-lid');
  const laptopModel = document.getElementById('laptop-model');

  if (laptopSection && laptopLid && laptopModel) {
    // Closed state: 75deg flat on base, scale 0.85
    // Open state: -10deg upright facing camera directly, scale 1.35
    let currentLidAngle = 75;
    let targetLidAngle = 75;
    let currentScale = 0.85;
    let targetScale = 0.85;

    const handleLaptopScroll = () => {
      const rect = laptopSection.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;

      if (scrollable <= 0) return;

      // Scrolled progress inside the 280vh track (0.0 when top hits viewport, 1.0 when bottom hits)
      const scrolled = -rect.top;
      let progress = scrolled / scrollable;
      progress = Math.max(0, Math.min(1, progress));

      // 4-Phase Progression matched to the reference video:
      // Phase 1 (0% to 10%): Laptop stays fixed, completely closed flat (75deg), scale 0.85 (Apple logo visible)
      // Phase 2 (10% to 65%): Lid lifts slowly from 75deg down to -10deg upright, while camera zooms from 0.85 to 1.35
      // Phase 3 (65% to 85%): Lid stays fully open at -10deg, zoomed in at 1.35, LinkedIn profile with #OpenToWork in full view
      // Phase 4 (85% to 100%): Section cleanly unpins as you scroll past and transitions to Projects
      if (progress <= 0.10) {
        targetLidAngle = 75;
        targetScale = 0.85;
      } else if (progress < 0.65) {
        const factor = (progress - 0.10) / 0.55;
        targetLidAngle = 75 - (factor * 85); // 75deg (flat) down to -10deg (upright)
        targetScale = 0.85 + (factor * 0.50); // 0.85 up to 1.35 (dolly zoom)
      } else {
        targetLidAngle = -10;
        targetScale = 1.35;
      }
    };

    // Silky lerp physics loop for smooth, heavy hardware movement
    const animateLaptopHinge = () => {
      currentLidAngle += (targetLidAngle - currentLidAngle) * 0.12;
      currentScale += (targetScale - currentScale) * 0.12;

      laptopLid.style.transform = `rotateX(${currentLidAngle.toFixed(1)}deg)`;
      laptopModel.style.transform = `scale(${currentScale.toFixed(3)})`;

      // Screen illuminates as lid lifts past 45deg
      if (currentLidAngle < 45) {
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
