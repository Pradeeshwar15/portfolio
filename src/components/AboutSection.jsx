import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IMPACT_METRICS, PILLAR_TABS, PROFILE, TRAJECTORY_PHASES } from '../data/portfolioData';

export default function AboutSection() {
  const [activePillar, setActivePillar] = useState('ai');
  const currentPillar = PILLAR_TABS.find((p) => p.key === activePillar) || PILLAR_TABS[0];

  return (
    <section id="about" className="about-section">
      <motion.div
        className="section-tag-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <span className="section-badge font-mono">&bull; ABOUT &amp; PHILOSOPHY</span>
        <h2 className="section-main-title">
          Driven by curiosity,
          <br />
          engineered with precision.
        </h2>
        <p className="section-subtitle-text">
          A Computer Science Engineering undergraduate and software engineer based in Tamil Nadu, India. I bridge
          rigorous systems fundamentals with expressive, production-ready AI/ML craft and scalable full-stack
          applications.
        </p>
      </motion.div>

      <div className="about-grid">
        <motion.div
          className="terminal-card glass-panel"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="terminal-card-header font-mono">
            <div className="terminal-dots">
              <span className="control-dot dot-red" />
              <span className="control-dot dot-yellow" />
              <span className="control-dot dot-green" />
              <span className="terminal-file-name">sys://identity/pradeeshwar_s.md</span>
            </div>
            <span className="terminal-status-online font-mono">&bull; STATUS: ONLINE</span>
          </div>

          <div className="terminal-body font-mono">
            <p className="term-p">
              My journey in computer science started with understanding what happens behind the screen: how operating
              systems schedule CPU tasks across competing processes, how deterministic solvers bypass compute
              bottlenecks, and how relational engines execute queries at scale.
            </p>
            <p className="term-p">
              Currently pursuing my{' '}
              <strong>
                Bachelor of Engineering in Computer Science &amp; Engineering at Adhi College of Engineering and
                Technology (8.5 CGPA)
              </strong>
              . I develop software with a deep appreciation for foundational systems architecture, transitioning
              abstract concepts into resilient digital platforms.
            </p>
            <p className="term-p">
              Today, that technical base powers production-ready platforms — including custom 5-Tier Hybrid RAG engines,
              enterprise ERP workflows, and computer vision civic portals.
            </p>
          </div>

          <div className="terminal-footer-strip">
            <div className="terminal-meta-col">
              <span className="meta-label font-mono">
                <i className="fas fa-university" /> INSTITUTION
              </span>
              <strong className="meta-val">{PROFILE.institution}</strong>
              <span className="meta-sub font-mono">{PROFILE.degree}</span>
            </div>
            <div className="terminal-meta-col">
              <span className="meta-label font-mono">
                <i className="fas fa-map-marker-alt" /> LOCATION BASE
              </span>
              <strong className="meta-val">{PROFILE.location}</strong>
              <span className="meta-sub font-mono">{PROFILE.timezone}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="about-sidebar-col"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.1 }}
        >
          <div className="identity-badge-card glass-panel">
            <div className="badge-card-top font-mono">
              <span>
                <i className="fas fa-id-badge text-emerald" /> ID_CARD // PS-2026
              </span>
              <span className="text-emerald">&bull; AVAILABLE</span>
            </div>
            <div className="badge-card-profile">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                className="badge-avatar"
                onError={(e) => {
                  e.currentTarget.src = PROFILE.avatarFallback;
                }}
              />
              <div className="badge-profile-info">
                <h3>{PROFILE.name}</h3>
                <p className="font-mono text-emerald">AI/ML &amp; Systems Developer</p>
                <div className="badge-social-links">
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                    <i className="fab fa-github" /> GitHub
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                    <i className="fab fa-linkedin" /> LinkedIn
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className="social-icon-btn" aria-label="Email">
                    <i className="fas fa-envelope" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="verified-metrics-card glass-panel">
            <div className="metrics-card-header font-mono">
              <i className="fas fa-check-circle text-emerald" /> VERIFIED IMPACT METRICS
            </div>
            <div className="metrics-2x2-grid">
              {IMPACT_METRICS.map((m) => (
                <div key={m.label} className="metric-item">
                  <span className={`metric-number ${m.tone}`}>{m.value}</span>
                  <span className="metric-title font-mono">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="pillars-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className="pillars-header">
          <div>
            <h3 className="pillars-title">
              <i className="fas fa-cubes text-emerald" /> Core Engineering Pillars
            </h3>
            <p className="pillars-sub font-mono">Key disciplines practiced across daily development</p>
          </div>
          <div className="pillar-tabs-control">
            {PILLAR_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`pillar-tab-btn ${activePillar === tab.key ? 'active' : ''}`}
                onClick={() => setActivePillar(tab.key)}
              >
                <i className={tab.icon} /> {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pillar-content-display">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPillar.key}
              className="pillar-panel active"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              <div className="pillar-panel-title">
                <h4>{currentPillar.title}</h4>
                <span className="core-discipline-tag font-mono">{currentPillar.badge}</span>
              </div>
              <p>{currentPillar.desc}</p>
              <div className="pillar-tags">
                {currentPillar.tags.map((tag) => (
                  <span key={tag} className="tag font-mono">
                    &bull; {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <motion.div
        className="trajectory-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className="trajectory-header">
          <div className="trajectory-header-left">
            <i className="fas fa-compass text-emerald" />
            <div>
              <h3 className="trajectory-title">Engineering Trajectory</h3>
              <p className="trajectory-sub font-mono">
                Chronological growth from academic foundations to high-scale delivery
              </p>
            </div>
          </div>
          <span className="trajectory-timeline-tag font-mono">2022 &mdash; PRESENT &amp; BEYOND</span>
        </div>

        <div className="trajectory-phases-grid">
          {TRAJECTORY_PHASES.map((phase) => (
            <div key={phase.number} className="trajectory-phase-col">
              <div>
                <div className="phase-meta font-mono">
                  <span className="phase-number text-emerald">{phase.number}</span>
                  <span className={`phase-status ${phase.active ? 'text-cyan' : ''}`}>{phase.status}</span>
                </div>
                <h4 className="phase-title">{phase.title}</h4>
                <span className="phase-loc font-mono">{phase.location}</span>
                <p className="phase-desc">{phase.desc}</p>
              </div>
              <div className={`phase-check font-mono ${phase.active ? 'text-cyan' : ''}`}>
                <i className={phase.active ? 'fas fa-circle-notch fa-spin' : 'fas fa-check-circle text-emerald'} />{' '}
                {phase.milestone}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
