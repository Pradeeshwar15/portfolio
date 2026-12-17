import { useCallback, useEffect, useRef, useState } from 'react';
import { Github, Hand, Mail, RotateCw, ShieldCheck, Sparkles } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import '../styles/footer-lanyard.css';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export default function FooterLanyard() {
  const { data } = usePortfolioData();
  const profile = data.profile || {};
  const contact = data.contact || {};
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const shadowPathRef = useRef(null);
  const basePathRef = useRef(null);
  const braidPathRef = useRef(null);
  const trimPathRef = useRef(null);
  const claspGroupRef = useRef(null);
  const impulseRef = useRef(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const triggerFlip = useCallback(() => {
    setIsFlipped((prev) => !prev);
    if (impulseRef.current) {
      impulseRef.current(0, -260);
    }
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const card = cardRef.current;
    const shadowPath = shadowPathRef.current;
    const basePath = basePathRef.current;
    const braidPath = braidPathRef.current;
    const trimPath = trimPathRef.current;
    const claspGroup = claspGroupRef.current;
    if (!stage || !card || !shadowPath || !basePath || !braidPath || !trimPath || !claspGroup) {
      return undefined;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;
    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
    };
    motionQuery.addEventListener?.('change', handleMotionChange);

    let metrics = {
      stageWidth: stage.clientWidth || 640,
      stageHeight: stage.clientHeight || 500,
      cardWidth: card.offsetWidth || 290,
      cardHeight: card.offsetHeight || 330,
    };

    const updateMetrics = () => {
      metrics = {
        stageWidth: stage.clientWidth || 640,
        stageHeight: stage.clientHeight || 500,
        cardWidth: card.offsetWidth || 290,
        cardHeight: card.offsetHeight || 330,
      };
    };

    const getAnchor = () => ({
      x: metrics.stageWidth / 2,
      y: 22,
    });

    const getRest = () => ({
      x: metrics.stageWidth / 2,
      y: metrics.stageHeight < 470 ? 84 : 104,
    });

    const initialRest = getRest();
    let cardX = initialRest.x;
    let cardY = initialRest.y;
    let targetX = initialRest.x;
    let targetY = initialRest.y;
    let velX = 0;
    let velY = 0;
    let rotZ = 0;

    let isDragging = false;
    let grabOffsetX = 0;
    let grabOffsetY = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastMoveTime = performance.now();
    let pointerVx = 0;
    let pointerVy = 0;

    impulseRef.current = (ix, iy) => {
      velX = clamp(velX + ix, -1400, 1400);
      velY = clamp(velY + iy, -1400, 1400);
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            const prevRest = getRest();
            updateMetrics();
            const nextRest = getRest();
            if (!isDragging) {
              cardX += nextRest.x - prevRest.x;
              cardY += nextRest.y - prevRest.y;
            }
          })
        : null;

    if (resizeObserver) {
      resizeObserver.observe(stage);
      resizeObserver.observe(card);
    }

    const toStageCoords = (clientX, clientY) => {
      const rect = stage.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const clampTarget = (x, y) => {
      const halfW = metrics.cardWidth / 2;
      const minX = Math.min(metrics.stageWidth / 2, halfW + 10);
      const maxX = Math.max(metrics.stageWidth / 2, metrics.stageWidth - halfW - 10);
      const minY = 54;
      const maxY = Math.max(minY + 20, metrics.stageHeight - metrics.cardHeight - 14);
      return {
        x: clamp(x, minX, maxX),
        y: clamp(y, minY, maxY),
      };
    };

    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      if (e.target.closest('button, a')) return;

      updateMetrics();
      const coords = toStageCoords(e.clientX, e.clientY);
      isDragging = true;
      setIsDraggingUI(true);

      grabOffsetX = coords.x - cardX;
      grabOffsetY = coords.y - cardY;
      targetX = cardX;
      targetY = cardY;

      lastPointerX = coords.x;
      lastPointerY = coords.y;
      lastMoveTime = performance.now();
      pointerVx = 0;
      pointerVy = 0;

      try {
        card.setPointerCapture?.(e.pointerId);
      } catch {
        // Ignore synthetic pointer capture errors
      }
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const coords = toStageCoords(e.clientX, e.clientY);
      const clamped = clampTarget(coords.x - grabOffsetX, coords.y - grabOffsetY);
      targetX = clamped.x;
      targetY = clamped.y;

      const now = performance.now();
      const moveDt = Math.max(0.004, (now - lastMoveTime) / 1000);
      const instVx = (coords.x - lastPointerX) / moveDt;
      const instVy = (coords.y - lastPointerY) / moveDt;

      pointerVx = pointerVx * 0.45 + instVx * 0.55;
      pointerVy = pointerVy * 0.45 + instVy * 0.55;

      lastPointerX = coords.x;
      lastPointerY = coords.y;
      lastMoveTime = now;
    };

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      setIsDraggingUI(false);

      const staleMs = performance.now() - lastMoveTime;
      const momentumScale = staleMs > 90 ? 0.15 : 0.72;
      velX = clamp(pointerVx * momentumScale, -1300, 1300);
      velY = clamp(pointerVy * momentumScale, -1300, 1300);
    };

    card.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    let rafId = 0;
    let lastFrameTime = performance.now();
    const startTime = lastFrameTime;

    const tick = (now) => {
      const dt = Math.min((now - lastFrameTime) / 1000, 0.04);
      lastFrameTime = now;
      const elapsed = (now - startTime) / 1000;

      const anchor = getAnchor();
      const rest = getRest();

      if (!isDragging) {
        const breezeX = prefersReducedMotion
          ? 0
          : Math.sin(elapsed * 1.15) * 7.5 + Math.sin(elapsed * 0.52) * 3.2;
        const breezeY = prefersReducedMotion ? 0 : Math.cos(elapsed * 0.9) * 2.4;

        const targetRestX = rest.x + breezeX;
        const targetRestY = rest.y + breezeY;

        const springK = 135;
        const damping = 7.4;

        const ax = (targetRestX - cardX) * springK - velX * damping;
        const ay = (targetRestY - cardY) * springK - velY * damping;

        velX += ax * dt;
        velY += ay * dt;
        cardX += velX * dt;
        cardY += velY * dt;

        const targetRot = prefersReducedMotion
          ? 0
          : clamp((cardX - rest.x) * 0.14 + velX * 0.02, -26, 26);
        rotZ += (targetRot - rotZ) * (1 - Math.exp(-14 * dt));
      } else {
        const follow = 1 - Math.exp(-30 * dt);
        cardX += (targetX - cardX) * follow;
        cardY += (targetY - cardY) * follow;

        const targetRot = clamp((cardX - anchor.x) * 0.12 + pointerVx * 0.014, -28, 28);
        rotZ += (targetRot - rotZ) * (1 - Math.exp(-16 * dt));
      }

      const renderX = cardX - metrics.cardWidth / 2;
      const renderY = cardY;
      card.style.transform = `translate3d(${renderX.toFixed(2)}px, ${renderY.toFixed(2)}px, 0) rotateZ(${rotZ.toFixed(2)}deg)`;

      // Keep strap & swivel clip locked to top-center slot (transform-origin: 50% 12px)
      const clipX = cardX;
      const clipY = cardY + 10;
      const dx = clipX - anchor.x;
      const dy = clipY - anchor.y;
      const rotRad = (rotZ * Math.PI) / 180;
      const sag = Math.min(28, Math.abs(dx) * 0.14 + Math.max(0, 88 - dy) * 0.24);

      const cp1X = anchor.x + dx * 0.18;
      const cp1Y = anchor.y + dy * 0.42 + sag * 0.45;
      const cp2X = clipX - Math.sin(rotRad) * 34 - dx * 0.08;
      const cp2Y = clipY - Math.cos(rotRad) * 34 + sag * 0.35;

      const d = `M ${anchor.x.toFixed(1)},${anchor.y.toFixed(1)} C ${cp1X.toFixed(1)},${cp1Y.toFixed(1)} ${cp2X.toFixed(1)},${cp2Y.toFixed(1)} ${clipX.toFixed(1)},${clipY.toFixed(1)}`;

      shadowPath.setAttribute('d', d);
      basePath.setAttribute('d', d);
      braidPath.setAttribute('d', d);
      trimPath.setAttribute('d', d);
      claspGroup.setAttribute(
        'transform',
        `translate(${clipX.toFixed(1)}, ${clipY.toFixed(1)}) rotate(${(rotZ * 0.7).toFixed(1)})`
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      motionQuery.removeEventListener?.('change', handleMotionChange);
      card.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      impulseRef.current = null;
    };
  }, []);

  const handleCardDoubleClick = (e) => {
    if (e.target.closest('button, a')) return;
    triggerFlip();
  };

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target === cardRef.current) {
        e.preventDefault();
        triggerFlip();
      }
    }
  };

  return (
    <div className="footer-lanyard-showcase" aria-label="Interactive developer pass">
      <div className="footer-lanyard-header">
        <span className="footer-lanyard-kicker font-mono">
          <Sparkles size={13} aria-hidden="true" />
          Digital Credential Pass
        </span>
      </div>

      <div className="footer-lanyard-stage" ref={stageRef}>
        <div className="footer-lanyard-anchor" aria-hidden="true">
          <div className="lanyard-mount-plate" />
          <div className="lanyard-metal-clasp">
            <span className="lanyard-clasp-rivet" />
          </div>
        </div>

        <svg className="footer-lanyard-svg" aria-hidden="true">
          <defs>
            <linearGradient id="footerLanyardRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#064e3b" />
            </linearGradient>
          </defs>
          <path ref={shadowPathRef} className="lanyard-strap-shadow" d="M 0,0 C 0,0 0,0 0,0" />
          <path ref={basePathRef} className="lanyard-strap-base" d="M 0,0 C 0,0 0,0 0,0" />
          <path ref={braidPathRef} className="lanyard-strap-braid" d="M 0,0 C 0,0 0,0 0,0" />
          <path ref={trimPathRef} className="lanyard-strap-trim" d="M 0,0 C 0,0 0,0 0,0" />
          <g ref={claspGroupRef} transform="translate(0, 0)">
            <circle cx="0" cy="-7" r="4.2" className="lanyard-swivel-ring" />
            <rect x="-4.5" y="-4" width="9" height="10" rx="2.5" className="lanyard-swivel-hook" />
            <circle cx="0" cy="1" r="2.1" className="lanyard-swivel-pin" />
          </g>
        </svg>

        <div
          ref={cardRef}
          className={`footer-lanyard-card ${isDraggingUI ? 'is-dragging' : ''}`}
          role="region"
          tabIndex={0}
          aria-label="Interactive Pradeeshwar S ID Pass. Drag to swing, double-click or use Flip Pass button to flip."
          onDoubleClick={handleCardDoubleClick}
          onKeyDown={handleCardKeyDown}
        >
          <div className={`footer-card-inner ${isFlipped ? 'is-flipped' : ''}`}>
            {/* FRONT FACE */}
            <div className="footer-card-face footer-card-front">
              <div className="badge-lanyard-slot" aria-hidden="true" />

              <div className="badge-top-meta font-mono">
                <span>ACCESS PASS</span>
                <span className="badge-id-pill">ID: PS-2026</span>
              </div>

              <div className="badge-avatar-wrap">
                <img
                  src={profile.openToWorkAvatar}
                  alt={`${profile.name} #OpenToWork portrait`}
                  className="badge-avatar-img"
                  loading="lazy"
                  decoding="async"
                  draggable="false"
                  onError={(e) => {
                    e.currentTarget.src = profile.avatarUrl;
                  }}
                />
                <span className="badge-opentowork-tag font-mono">#OPENTOWORK</span>
              </div>

              <div className="badge-identity">
                <h3 className="badge-name">{String(profile.name || 'PRADEESHWAR S').toUpperCase()}</h3>
                <span className="badge-role font-mono">{String(profile.subtitle || 'SOFTWARE & AI ENGINEER').toUpperCase()}</span>
              </div>

              <div className="badge-status-pill font-mono">
                <span className="status-pulse-dot" aria-hidden="true" />
                <span>{contact.lanyardTag || 'OPEN TO WORK & FREELANCE'}</span>
              </div>

              <div className="badge-strip-footer" aria-hidden="true">
                <div className="badge-barcode-strip" />
                <div className="badge-mini-qr">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>

            {/* BACK FACE */}
            <div className="footer-card-face footer-card-back font-mono">
              <div className="badge-lanyard-slot" aria-hidden="true" />
              <div className="badge-magstripe" aria-hidden="true" />

              <div className="badge-back-content">
                <div className="badge-univ-block">
                  <strong>{String(profile.institution || 'ADHI COLLEGE OF ENG & TECH').toUpperCase()}</strong>
                  <span>{profile.degree || 'B.E. CSE (2023 - 2027)'}</span>
                </div>

                <div className="badge-back-links">
                  <a href={`mailto:${profile.email}`} className="badge-back-link">
                    <Mail size={12} aria-hidden="true" />
                    <span>{profile.email}</span>
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="badge-back-link"
                  >
                    <Github size={12} aria-hidden="true" />
                    <span>{String(profile.github || 'github.com/Pradeeshwar15').replace(/^https?:\/\//, '')}</span>
                  </a>
                </div>

                <div className="badge-back-footer">
                  <span className="badge-verified-seal">
                    <ShieldCheck size={12} aria-hidden="true" />
                    VERIFIED
                  </span>
                  <span className="badge-back-hint">Double-click or tap Flip</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-lanyard-controls font-mono">
        <span className="footer-lanyard-caption">
          <Hand size={13} className="text-emerald" aria-hidden="true" />
          Interactive Pass &mdash; Drag, Toss or Double-Click to Flip
        </span>
        <button
          type="button"
          className="footer-lanyard-flip-btn"
          onClick={triggerFlip}
          aria-pressed={isFlipped}
        >
          <RotateCw size={13} aria-hidden="true" />
          <span>Flip Pass</span>
        </button>
      </div>
    </div>
  );
}
