import { Fragment } from 'react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import FooterLanyard from './FooterLanyard';

export default function ContactFooter({ onCopy }) {
  const { data } = usePortfolioData();
  const profile = data.profile || {};
  const contact = data.contact || {};
  const headlineLines = String(contact.headline || "Let's build something\ngreat together.").split('\n');

  return (
    <section id="contact" className="contact-section">
      <div className="section-tag-header">
        <span className="section-badge font-mono">{contact.badge || 'Get In Touch'}</span>
        <h2 className="section-main-title">
          {headlineLines.map((line, idx) => (
            <Fragment key={idx}>
              {line}
              {idx < headlineLines.length - 1 && <br />}
            </Fragment>
          ))}
        </h2>
        <p className="section-subtitle-text">
          {contact.subtitle ||
            'Looking for an engineering role, internship, or project collaboration? Reach out directly through any of these channels.'}
        </p>
      </div>

      <div className="contact-bento-grid">
        <div className="bento-card glass-panel" id="bento-email-card">
          <div className="bento-top-row">
            <div className="bento-icon-box text-emerald">
              <i className="fas fa-envelope" />
            </div>
            <span className="bento-channel-pill font-mono">Email</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">Direct Email</h3>
            <p className="bento-sub text-emerald font-mono">{profile.email}</p>
            <p className="bento-desc">Best way to reach me for job opportunities and collaborations.</p>
          </div>
          <div className="bento-actions-row font-mono">
            <a href={`mailto:${profile.email}`} className="bento-link-action">
              Send Email
            </a>
            <button
              type="button"
              className="bento-copy-btn"
              onClick={() => onCopy(profile.email, 'Email address copied to clipboard!')}
            >
              <i className="fas fa-copy" /> Copy
            </button>
          </div>
        </div>

        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="bento-card glass-panel">
          <div className="bento-top-row">
            <div className="bento-icon-box text-cyan">
              <i className="fab fa-linkedin" />
            </div>
            <span className="bento-channel-pill font-mono">LinkedIn</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">LinkedIn Profile</h3>
            <p className="bento-sub text-cyan font-mono">{String(profile.linkedin || '').replace(/^https?:\/\//, '')}</p>
            <p className="bento-desc">Connect with me for professional updates and hiring inquiries.</p>
          </div>
          <div className="bento-actions-row font-mono">
            <span className="bento-link-action">View Profile &rarr;</span>
          </div>
        </a>

        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="bento-card glass-panel">
          <div className="bento-top-row">
            <div className="bento-icon-box text-white">
              <i className="fab fa-github" />
            </div>
            <span className="bento-channel-pill font-mono">GitHub</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">GitHub</h3>
            <p className="bento-sub text-white font-mono">{String(profile.github || '').replace(/^https?:\/\//, '')}</p>
            <p className="bento-desc">Browse my repositories, architecture code, and benchmarks.</p>
          </div>
          <div className="bento-actions-row font-mono">
            <span className="bento-link-action">Explore Repos &rarr;</span>
          </div>
        </a>

        <div className="bento-card glass-panel">
          <div className="bento-top-row">
            <div className="bento-icon-box text-emerald">
              <i className="fas fa-phone" />
            </div>
            <span className="bento-channel-pill font-mono">Phone</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">Direct Call</h3>
            <p className="bento-sub text-emerald font-mono">{profile.phone}</p>
            <p className="bento-desc">Available for interviews, technical calls, and quick syncs.</p>
          </div>
          <div className="bento-actions-row font-mono">
            <a href={`tel:${profile.phoneHref}`} className="bento-link-action">
              Call Now
            </a>
            <button
              type="button"
              className="bento-copy-btn"
              onClick={() => onCopy(profile.phoneHref, 'Phone number copied to clipboard!')}
            >
              <i className="fas fa-copy" /> Copy
            </button>
          </div>
        </div>
      </div>

      <div className="location-availability-bar glass-panel font-mono">
        <div className="loc-left">
          <i className="fas fa-map-marker-alt text-emerald" />{' '}
          <span>
            <strong>{profile.location}</strong> &mdash; Open to Remote &amp; On-Site Roles
          </span>
        </div>
        <div className="loc-status text-emerald">
          <span className="status-pulse-dot" />
          <span>{profile.badge}</span>
        </div>
      </div>

      <FooterLanyard />

      <footer className="signature-footer">
        <div className="footer-meta-nav font-mono">
          <div className="footer-brand">
            <strong>{String(profile.name || 'PRADEESHWAR S').toUpperCase()}</strong>
            <span>&copy; 2026 &bull; {profile.subtitle}</span>
            <span>{profile.location}</span>
          </div>
          <div className="footer-links-group">
            <span className="group-title">Sections</span>
            <a href="#home">Home</a>
            <a href="#workstation">LinkedIn</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
          </div>
          <div className="footer-links-group">
            <span className="group-title">Profiles</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
          <div className="footer-links-group">
            <span className="group-title">Resume</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" download="Pradeeshwar_Resume.pdf">
              Download Resume (PDF)
            </a>
          </div>
        </div>

        <div className="dot-matrix-display" aria-label="PRADEESHWAR">
          <div className="dot-matrix-text">PRADEESHWAR</div>
        </div>

        <div className="footer-back-top font-mono">
          <a href="#home" className="back-to-top-btn">
            <i className="fas fa-arrow-up" /> Back to Top
          </a>
        </div>
      </footer>
    </section>
  );
}
