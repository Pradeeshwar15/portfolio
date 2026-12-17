import { motion } from 'framer-motion';
import { MARQUEE_TECHS, PROFILE } from '../data/portfolioData';
import HeroAvatar3D from './HeroAvatar3D';

export default function HeroSection() {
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

        <HeroAvatar3D />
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
