import { Fragment, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioData } from '../context/PortfolioDataContext';

export default function AboutSection() {
  const { data } = usePortfolioData();
  const {
    about,
    impactMetrics,
    pillarTabs,
    profile,
    trajectoryPhases,
  } = data;

  const [activePillar, setActivePillar] = useState(pillarTabs[0]?.key || 'ai');
  const currentPillar = pillarTabs.find((p) => p.key === activePillar) || pillarTabs[0];
  const headlineLines = String(about.headline || '').split('\n');

  return (
    <section id="about" className="about-section">
      <motion.div
        className="section-tag-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-badge font-mono">{about.badge}</span>
        <h2 className="section-main-title">
          {headlineLines.map((line, i) => (
            <Fragment key={i}>
              {line}
              {i < headlineLines.length - 1 && <br />}
            </Fragment>
          ))}
        </h2>
        <p className="section-subtitle-text">{about.subtitle}</p>
      </motion.div>

      <div className="about-grid">
        <motion.div
          className="terminal-card glass-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3 className="pillars-title" style={{ marginBottom: '1rem' }}>
              {about.focusHeading}
            </h3>
            <div className="terminal-body" style={{ padding: '0 0 1.25rem 0' }}>
              {(about.paragraphs || []).map((para, idx) => (
                <p key={idx} className="term-p">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="terminal-footer-strip">
            <div className="terminal-meta-col">
              <span className="meta-label font-mono">
                <i className="fas fa-university" /> Institution
              </span>
              <strong className="meta-val">{profile.institution}</strong>
              <span className="meta-sub font-mono">{profile.degree}</span>
            </div>
            <div className="terminal-meta-col">
              <span className="meta-label font-mono">
                <i className="fas fa-map-marker-alt" /> Location
              </span>
              <strong className="meta-val">{profile.location}</strong>
              <span className="meta-sub font-mono">{profile.timezone}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="about-sidebar-col"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="identity-badge-card glass-panel">
            <div className="badge-card-profile">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="badge-avatar"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = profile.avatarFallback;
                }}
              />
              <div className="badge-profile-info">
                <h3>{profile.name}</h3>
                <p className="font-mono text-emerald" style={{ fontSize: '0.82rem' }}>
                  {profile.subtitle}
                </p>
                <div className="badge-social-links">
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                    <i className="fab fa-github" /> GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-icon-btn">
                    <i className="fab fa-linkedin" /> LinkedIn
                  </a>
                  <a href={`mailto:${profile.email}`} className="social-icon-btn" aria-label="Email">
                    <i className="fas fa-envelope" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="verified-metrics-card glass-panel">
            <div className="metrics-card-header font-mono">
              <i className="fas fa-chart-line text-emerald" /> Key Highlights
            </div>
            <div className="metrics-2x2-grid">
              {impactMetrics.map((m, idx) => (
                <div key={`${m.label}-${idx}`} className="metric-item">
                  <span className={`metric-number ${m.tone}`}>{m.value}</span>
                  <span className="metric-title font-mono">{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {currentPillar && (
        <motion.div
          className="pillars-card glass-panel"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
        >
          <div className="pillars-header">
            <div>
              <h3 className="pillars-title">Core Focus Areas</h3>
              <p className="pillars-sub font-mono">Primary disciplines I build with</p>
            </div>
            <div className="pillar-tabs-control">
              {pillarTabs.map((tab) => (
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
                  {(currentPillar.tags || []).map((tag) => (
                    <span key={tag} className="tag font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      <motion.div
        className="trajectory-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="trajectory-header">
          <div>
            <h3 className="trajectory-title">Engineering Journey</h3>
            <p className="trajectory-sub font-mono">Progression from fundamentals to production AI builds</p>
          </div>
          <span className="trajectory-timeline-tag font-mono">{about.trajectoryRange}</span>
        </div>

        <div className="trajectory-phases-grid">
          {trajectoryPhases.map((phase, idx) => (
            <div key={`${phase.number}-${idx}`} className="trajectory-phase-col">
              <div>
                <div className="phase-meta font-mono">
                  <span className="phase-number text-emerald">{phase.number}</span>
                  <span className={`phase-status ${phase.active ? 'text-cyan' : ''}`}>{phase.status}</span>
                </div>
                <h4 className="phase-title">{phase.title}</h4>
                <span className="phase-loc font-mono">{phase.location}</span>
                <p className="phase-desc" style={{ marginBottom: 0 }}>
                  {phase.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
