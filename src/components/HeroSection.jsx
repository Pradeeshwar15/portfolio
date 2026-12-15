import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MARQUEE_TECHS, PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const pathRef = useRef(null);
  const clipRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    const container = stageRef.current;
    const card = cardRef.current;
    const pathEl = pathRef.current;
    const clipEl = clipRef.current;
    if (!container || !card || !pathEl || !clipEl) return undefined;

    let isDragging = false;
    let velX = 0;
    let velY = 0;
    let rotZ = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let pointerVx = 0;
    let pointerVy = 0;
    let rafId = null;

    const getStageDim = () => {
      const rect = container.getBoundingClientRect();
      return {
        width: rect.width || 340,
        height: rect.height || 500,
      };
    };

    const getAnchor = () => ({ x: getStageDim().width / 2, y: 14 });
    const getRest = () => ({ x: getStageDim().width / 2, y: 130 });

    const initial = getRest();
    let cardX = initial.x;
    let cardY = initial.y;
    let targetX = initial.x;
    let targetY = initial.y;

    const getLocalCoords = (clientX, clientY) => {
      const rect = container.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const tick = () => {
      const anchor = getAnchor();
      const rest = getRest();

      if (!isDragging) {
        const springK = 0.065;
        const damping = 0.86;
        velX = (velX + (rest.x - cardX) * springK) * damping;
        velY = (velY + (rest.y - cardY) * springK) * damping;
        cardX += velX;
        cardY += velY;
        rotZ = velX * 0.85 + (cardX - rest.x) * 0.08;
      } else {
        cardX += (targetX - cardX) * 0.55;
        cardY += (targetY - cardY) * 0.55;
        rotZ = (cardX - anchor.x) * 0.05;
      }

      const renderX = cardX - 125;
      const renderY = cardY;
      card.style.transform = `translate3d(${renderX.toFixed(1)}px, ${renderY.toFixed(1)}px, 0px) rotateZ(${rotZ.toFixed(2)}deg)`;

      const cardClipX = cardX;
      const cardClipY = cardY + 10;
      const midX = (anchor.x + cardClipX) / 2;
      const sag = Math.min(45, Math.abs(cardClipX - anchor.x) * 0.15 + 10);
      const midY = (anchor.y + cardClipY) / 2 + sag;

      pathEl.setAttribute(
        'd',
        `M ${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} Q ${midX.toFixed(1)},${midY.toFixed(1)} ${cardClipX.toFixed(1)},${cardClipY.toFixed(1)}`
      );
      clipEl.setAttribute('cx', cardClipX.toFixed(1));
      clipEl.setAttribute('cy', cardClipY.toFixed(1));

      rafId = requestAnimationFrame(tick);
    };

    const beginDrag = (clientX, clientY) => {
      isDragging = true;
      const coords = getLocalCoords(clientX, clientY);
      targetX = coords.x;
      targetY = coords.y - 30;
      lastPointerX = coords.x;
      lastPointerY = coords.y;
      pointerVx = 0;
      pointerVy = 0;
    };

    const moveDrag = (clientX, clientY) => {
      if (!isDragging) return;
      const coords = getLocalCoords(clientX, clientY);
      const dim = getStageDim();
      targetX = Math.max(-80, Math.min(dim.width + 80, coords.x));
      targetY = Math.max(50, Math.min(dim.height - 20, coords.y - 30));
      pointerVx = coords.x - lastPointerX;
      pointerVy = coords.y - lastPointerY;
      lastPointerX = coords.x;
      lastPointerY = coords.y;
    };

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      velX = Math.max(-25, Math.min(25, pointerVx * 0.8));
      velY = Math.max(-25, Math.min(25, pointerVy * 0.8));
    };

    const onMouseDown = (e) => beginDrag(e.clientX, e.clientY);
    const onMouseMove = (e) => moveDrag(e.clientX, e.clientY);
    const onTouchStart = (e) => {
      if (e.touches[0]) beginDrag(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e) => {
      if (e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onDblClick = () => {
      velY -= 28;
      setIsFlipped((prev) => !prev);
    };

    let lastScrollY = window.scrollY;
    const onScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;
      if (!isDragging && Math.abs(delta) > 1 && window.scrollY < 600) {
        velY += Math.max(-12, Math.min(12, delta * 0.35));
      }
    };

    card.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', endDrag);
    card.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', endDrag);
    card.addEventListener('dblclick', onDblClick);
    window.addEventListener('scroll', onScroll, { passive: true });

    rafId = requestAnimationFrame(tick);

    return () => {
      card.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', endDrag);
      card.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', endDrag);
      card.removeEventListener('dblclick', onDblClick);
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const marqueeItems = [...MARQUEE_TECHS, ...MARQUEE_TECHS];

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="status-pill font-mono">
            <span className="status-pulse-dot" />
            <span>{PROFILE.badge}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">Hello</span>
            <span className="hero-name">I am {PROFILE.shortName}</span>{' '}
            <span className="hero-surname">S</span>
          </h1>

          <h2 className="hero-role font-mono">{PROFILE.role}</h2>

          <p className="hero-description">
            Computer Science Engineering undergraduate and software engineer based in India. Engineering production-grade{' '}
            <strong>Generative AI systems</strong>, <strong>5-Tier Hybrid RAG architectures</strong>, and{' '}
            <strong>autonomous agents</strong>. Track record of cutting LLM token costs by <strong>~70%</strong> and
            building deterministic solvers with sub-5ms latencies.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Let&apos;s connect</span>
              <i className="fas fa-arrow-right" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary font-mono"
              style={{ fontSize: '0.8rem' }}
            >
              <i className="fas fa-file-pdf text-emerald" />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>

        <div className="hero-lanyard-stage" id="lanyard-container" ref={stageRef}>
          <div className="lanyard-ceiling-anchor" id="hero-ceiling-anchor">
            <div className="ceiling-bracket" />
            <div className="ceiling-clip">
              <span className="clip-pivot" />
            </div>
          </div>

          <svg id="lanyard-svg" className="lanyard-svg-canvas">
            <path ref={pathRef} id="lanyard-path" d="M 0,0 Q 0,0 0,0" />
            <circle ref={clipRef} id="lanyard-clip-circle" cx="0" cy="0" r="4.5" />
          </svg>

          <div
            ref={cardRef}
            id="id-card"
            className="lanyard-card"
            title="Drag to swing • Double-click to flip!"
          >
            <div className={`card-inner-3d ${isFlipped ? 'flipped' : ''}`}>
              <div className="card-face card-front glass-panel">
                <div className="card-lanyard-slot" />
                <div className="card-avatar-box">
                  <img
                    src={PROFILE.openToWorkAvatar}
                    alt={PROFILE.name}
                    onError={(e) => {
                      e.currentTarget.src = PROFILE.avatarUrl;
                    }}
                  />
                  <span className="avatar-live-indicator" />
                </div>
                <div className="card-identity-meta">
                  <h3 className="card-user-name">PRADEESHWAR S</h3>
                  <span className="card-user-title font-mono">AI/ML &bull; SYSTEMS DEV</span>
                </div>
                <div className="card-footer-meta font-mono">
                  <div className="chip-graphic">
                    <span className="chip-wire" />
                  </div>
                  <span className="card-id-code">ID: PS-2026</span>
                  <span className="card-badge-status">&bull; ADHI CSE</span>
                </div>
                <div className="card-barcode font-mono">||| | ||||| || |||||| | ||| ||||</div>
              </div>

              <div className="card-face card-back glass-panel font-mono">
                <div className="card-lanyard-slot" />
                <div className="card-magstripe" />
                <div className="card-back-body">
                  <div className="card-chip-back">
                    <div className="chip-graphic">
                      <span className="chip-wire" />
                    </div>
                    <span className="card-back-serial">SEC-AUTH // 0x7E3F</span>
                  </div>
                  <div className="card-back-univ">
                    <strong>ADHI COLLEGE OF ENG &amp; TECH</strong>
                    <span>B.E. Computer Science &amp; Eng</span>
                    <span className="text-emerald">CGPA: 8.5 / 10 &bull; 2023-2027</span>
                  </div>
                  <div className="card-signature-line">
                    <span className="sig-label">AUTHORIZED SIGNATURE</span>
                    <span className="sig-val">Pradeeshwar S</span>
                  </div>
                  <div className="card-back-footer">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-qr-box"
                      title="View LinkedIn Profile"
                    >
                      <i className="fab fa-linkedin" />
                      <span>LINKEDIN</span>
                    </a>
                    <span className="card-security-seal">&bull; VERIFIED TALENT &bull;</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lanyard-hint-badge font-mono">
            <i className="fas fa-hand-pointer" /> Drag card anywhere across screen &bull; Double-click to flip
          </div>
        </div>
      </div>

      <div className="tech-marquee-wrapper">
        <div className="tech-marquee-track">
          {marqueeItems.map((tech, idx) => (
            <span key={`${tech.name}-${idx}`} className="tech-pill font-mono">
              <i className={tech.icon} style={{ color: tech.color }} /> {tech.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
