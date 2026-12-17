import { motion } from 'framer-motion';
import { usePortfolioData } from '../context/PortfolioDataContext';
import HeroAvatar3D from './HeroAvatar3D';

export default function HeroSection() {
  const { data } = usePortfolioData();
  const { profile, hero, marqueeTechs } = data;
  const marqueeItems = [...marqueeTechs, ...marqueeTechs];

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
            <span>{profile.badge}</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-greeting">{hero.greeting}</span>
            <span className="hero-name">I am {profile.shortName}</span>{' '}
            <span className="hero-surname">{profile.surname}</span>
          </h1>

          <h2 className="hero-role font-mono">{profile.role}</h2>

          <p className="hero-description">{hero.summary}</p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Let&apos;s connect</span>
              <i className="fas fa-arrow-right" />
            </a>
            <a
              href={profile.resumeUrl}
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
