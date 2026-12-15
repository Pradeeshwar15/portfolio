import { PROFILE } from '../data/portfolioData';

export default function ContactFooter({ onCopy }) {
  return (
    <section id="contact" className="contact-section">
      <div className="section-tag-header">
        <span className="section-badge font-mono">&bull; GET IN TOUCH</span>
        <h2 className="section-main-title">
          Let&apos;s build something
          <br />
          exceptional together.
        </h2>
        <p className="section-subtitle-text">
          Have a project in mind, an engineering role, an internship opportunity, or simply want to connect? Reach out
          directly through any of my verified channels below.
        </p>
      </div>

      <div className="contact-bento-grid">
        <div className="bento-card glass-panel" id="bento-email-card">
          <div className="bento-top-row">
            <div className="bento-icon-box text-emerald">
              <i className="fas fa-envelope" />
            </div>
            <span className="bento-channel-pill font-mono">PRIMARY CHANNEL ↗</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">Direct Email</h3>
            <p className="bento-sub text-emerald font-mono">{PROFILE.email}</p>
            <p className="bento-desc">
              Fastest response for technical role inquiries, project collaborations, and discussions.
            </p>
          </div>
          <div className="bento-actions-row font-mono">
            <a href={`mailto:${PROFILE.email}`} className="bento-link-action">
              Launch Mail Client
            </a>
            <button
              type="button"
              className="bento-copy-btn"
              onClick={() => onCopy(PROFILE.email, 'Email address copied to clipboard!')}
            >
              <i className="fas fa-copy" /> Copy Address
            </button>
          </div>
        </div>

        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="bento-card glass-panel">
          <div className="bento-top-row">
            <div className="bento-icon-box text-cyan">
              <i className="fab fa-linkedin" />
            </div>
            <span className="bento-channel-pill font-mono">PROFESSIONAL NETWORK ↗</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">LinkedIn</h3>
            <p className="bento-sub text-cyan font-mono">linkedin.com/in/pradeeshwars</p>
            <p className="bento-desc">Connect for professional networking, engineering discussions, and career updates.</p>
          </div>
          <div className="bento-actions-row font-mono">
            <span className="bento-link-action">View Profile &rarr;</span>
          </div>
        </a>

        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="bento-card glass-panel">
          <div className="bento-top-row">
            <div className="bento-icon-box text-white">
              <i className="fab fa-github" />
            </div>
            <span className="bento-channel-pill font-mono">CODE REPOSITORIES ↗</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">GitHub Lab</h3>
            <p className="bento-sub text-white font-mono">github.com/Pradeeshwar15</p>
            <p className="bento-desc">Explore my open-source code repositories, algorithm benchmarks, and commits.</p>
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
            <span className="bento-channel-pill font-mono">DIRECT LINE ↗</span>
          </div>
          <div className="bento-content">
            <h3 className="bento-title">Direct Contact</h3>
            <p className="bento-sub text-emerald font-mono">{PROFILE.phone}</p>
            <p className="bento-desc">
              Available for voice interviews, technical syncs, and urgent project updates.
            </p>
          </div>
          <div className="bento-actions-row font-mono">
            <a href={`tel:${PROFILE.phoneHref}`} className="bento-link-action">
              Call Number
            </a>
            <button
              type="button"
              className="bento-copy-btn"
              onClick={() => onCopy(PROFILE.phoneHref, 'Phone number copied to clipboard!')}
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
            <strong>Chennai &bull; Tiruvannamalai, India</strong> &mdash; Available for Remote &amp; On-Site Roles
          </span>
        </div>
        <div className="loc-status text-emerald">
          <span className="status-pulse-dot" />
          <span>ACTIVE &amp; READY TO COLLABORATE</span>
        </div>
      </div>

      <footer className="signature-footer">
        <div className="footer-meta-nav font-mono">
          <div className="footer-brand">
            <strong>PRADEESHWAR S</strong>
            <span>&copy; 2026 &bull; AI/ML &amp; SOFTWARE DEVELOPER</span>
            <span>TAMIL NADU, INDIA</span>
          </div>
          <div className="footer-links-group">
            <span className="group-title">NAVIGATION</span>
            <a href="#home">HOME</a>
            <a href="#about">ABOUT</a>
            <a href="#workstation">WORKSTATION</a>
            <a href="#projects">PROJECTS</a>
            <a href="#education">EDUCATION</a>
            <a href="#skills">SKILLS</a>
          </div>
          <div className="footer-links-group">
            <span className="group-title">CONNECT</span>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GITHUB
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LINKEDIN
            </a>
            <a href={`mailto:${PROFILE.email}`}>EMAIL</a>
          </div>
          <div className="footer-links-group">
            <span className="group-title">DIRECT INQUIRY</span>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer" download="Pradeeshwar_Resume.pdf">
              DOWNLOAD ATS RESUME
            </a>
            <span className="text-emerald">&bull; AVAILABLE FOR HIRE</span>
          </div>
        </div>

        <div className="dot-matrix-display" aria-label="PRADEESHWAR">
          <div className="dot-matrix-text">PRADEESHWAR</div>
        </div>

        <div className="footer-back-top font-mono">
          <a href="#home" className="back-to-top-btn">
            <i className="fas fa-arrow-up" /> BACK TO TOP
          </a>
        </div>
      </footer>
    </section>
  );
}
