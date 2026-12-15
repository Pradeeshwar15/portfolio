import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function WorkstationSection() {
  const sectionRef = useRef(null);
  const lidRef = useRef(null);
  const modelRef = useRef(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [screenActive, setScreenActive] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const lid = lidRef.current;
    const model = modelRef.current;
    if (!section || !lid || !model) return undefined;

    let currentLidAngle = 75;
    let targetLidAngle = 75;
    let currentScale = 0.85;
    let targetScale = 0.85;
    let rafId = null;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollable));
      setScrollPct(Math.round(progress * 100));

      const isMobile = window.innerWidth < 768;
      const minScale = isMobile ? 0.85 : 0.85;
      const maxScale = isMobile ? 1.02 : 1.35;

      if (progress <= 0.1) {
        targetLidAngle = 75;
        targetScale = minScale;
      } else if (progress < 0.65) {
        const factor = (progress - 0.1) / 0.55;
        targetLidAngle = 75 - factor * 85;
        targetScale = minScale + factor * (maxScale - minScale);
      } else {
        targetLidAngle = -10;
        targetScale = maxScale;
      }
    };

    const animateHinge = () => {
      currentLidAngle += (targetLidAngle - currentLidAngle) * 0.12;
      currentScale += (targetScale - currentScale) * 0.12;

      lid.style.transform = `rotateX(${currentLidAngle.toFixed(1)}deg)`;
      model.style.transform = `scale(${currentScale.toFixed(3)})`;

      const active = currentLidAngle < 45;
      setScreenActive((prev) => (prev !== active ? active : prev));

      rafId = requestAnimationFrame(animateHinge);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    rafId = requestAnimationFrame(animateHinge);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="workstation" className="workstation-section" ref={sectionRef}>
      <div className="workstation-sticky-container" id="workstation-sticky">
        <div className="section-center-header">
          <h2 className="workstation-main-title">Interactive Workstation.</h2>
          <p className="workstation-subtitle font-mono">
            Scroll down to unfold the MacBook Pro and explore live credentials.
          </p>
          <div className="workstation-progress-pill font-mono">
            <span>{screenActive ? 'OPENED // LINKEDIN LIVE' : 'CLOSED // SCROLL TO UNFOLD'}</span>
            <div className="workstation-mini-bar">
              <div className="workstation-mini-fill" style={{ width: `${scrollPct}%` }} />
            </div>
            <span className="text-emerald">{scrollPct}%</span>
          </div>
        </div>

        <div className="laptop-3d-stage" id="laptop-stage">
          <div className="laptop-surface-glow" />

          <div className="laptop-3d-model" id="laptop-model" ref={modelRef}>
            <div className={`laptop-lid ${screenActive ? 'screen-active' : ''}`} id="laptop-lid" ref={lidRef}>
              <div className="lid-flipper">
                <div className="laptop-lid-outer">
                  <div className="macbook-apple-logo">
                    <svg viewBox="0 0 170 170" width="48" height="48" fill="currentColor">
                      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.69-7.85-11.97-14.42-6.19-9.5-10.97-20.2-14.34-32.11-3.37-11.9-5.06-23.23-5.06-33.99 0-14.43 3.66-26.4 10.99-35.91 7.33-9.52 16.58-14.39 27.75-14.62 4.9 0 10.37 1.34 16.4 4.02 6.03 2.68 9.94 4.09 11.73 4.23 1.95-.27 6.13-1.74 12.54-4.42 6.4-2.68 12.04-3.88 16.91-3.6 12.55.98 22.84 5.92 30.87 14.82-10.98 6.64-16.32 15.69-16.02 27.16.3 9.4 3.99 17.27 11.09 23.6 7.1 6.33 15.7 9.93 25.8 10.8-2.3 7.08-5.18 14.68-8.64 22.8zM119.22 31.84c0-7.36 2.67-14.44 8.01-21.25 5.34-6.8 11.95-10.59 19.83-11.37.11 1.09.16 2.06.16 2.92 0 7.37-2.73 14.38-8.19 21.03-5.46 6.66-12.05 10.43-19.78 11.31-.03-.87-.03-1.76-.03-2.64z" />
                    </svg>
                  </div>
                  <div className="macbook-outer-notch" />
                </div>

                <div className="laptop-lid-inner">
                  <div className="laptop-screen-display linkedin-screen-display">
                    <div className="screen-camera-notch">
                      <span className="camera-lens" />
                      <span className="camera-led" />
                    </div>

                    <div className="screen-browser-bar font-mono">
                      <div className="window-controls">
                        <span className="control-dot dot-red" />
                        <span className="control-dot dot-yellow" />
                        <span className="control-dot dot-green" />
                      </div>
                      <div className="browser-address-pill">
                        <i className="fas fa-lock text-emerald" />
                        <span>https://linkedin.com/in/pradeeshwars</span>
                      </div>
                      <div className="screen-ssl-badge">
                        <span className="status-pulse-dot" />
                        <span>ONLINE</span>
                      </div>
                    </div>

                    <div className="linkedin-view-wrapper">
                      <div className="linkedin-screenshot-stage">
                        <img
                          src={PROFILE.linkedinScreenshot}
                          alt="Pradeeshwar S LinkedIn Profile"
                          className="linkedin-authentic-img"
                        />
                        <div className="linkedin-interactive-actions">
                          <a
                            href={PROFILE.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="in-btn in-btn-primary"
                          >
                            <i className="fab fa-linkedin" />
                            <span>Connect</span>
                          </a>
                          <a href="#contact" className="in-btn in-btn-secondary">
                            <i className="fas fa-paper-plane" />
                            <span>Message</span>
                          </a>
                          <a
                            href={PROFILE.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="in-btn in-btn-outline font-mono"
                          >
                            <span>
                              View Profile <i className="fas fa-external-link-alt" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="laptop-base macbook-base">
              <div className="macbook-speaker speaker-left" />
              <div className="keyboard-well">
                <div className="keyboard-row fn-row">
                  <span className="key key-esc">esc</span>
                  {['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'].map((k) => (
                    <span key={k} className="key">
                      {k}
                    </span>
                  ))}
                  <span className="key key-touchid">
                    <i className="fas fa-fingerprint" />
                  </span>
                </div>
                <div className="keyboard-row">
                  {['~', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='].map((k) => (
                    <span key={k} className="key">
                      {k}
                    </span>
                  ))}
                  <span className="key key-del">del</span>
                </div>
                <div className="keyboard-row">
                  <span className="key key-tab">tab</span>
                  {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'].map((k) => (
                    <span key={k} className="key">
                      {k}
                    </span>
                  ))}
                </div>
                <div className="keyboard-row">
                  <span className="key key-caps">caps</span>
                  {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'"].map((k) => (
                    <span key={k} className="key">
                      {k}
                    </span>
                  ))}
                  <span className="key key-enter">return</span>
                </div>
                <div className="keyboard-row">
                  <span className="key key-mod">fn</span>
                  <span className="key key-mod">ctrl</span>
                  <span className="key key-mod">opt</span>
                  <span className="key key-mod">cmd</span>
                  <span className="key key-space" />
                  <span className="key key-mod">cmd</span>
                  <span className="key key-mod">opt</span>
                </div>
              </div>
              <div className="macbook-speaker speaker-right" />
              <div className="laptop-trackpad macbook-trackpad" />
              <div className="laptop-front-lip">
                <div className="lip-notch" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
