import { motion } from 'framer-motion';
import { usePortfolioData } from '../context/PortfolioDataContext';

export default function EducationSection({ onInspectRecognition }) {
  const { data } = usePortfolioData();
  const educationItems = data.educationItems || [];
  const recognitions = data.recognitions || [];
  return (
    <section id="education" className="academic-section">
      <div className="section-tag-header">
        <span className="section-badge font-mono">&bull; ACADEMIC PATHWAY</span>
        <h2 className="section-main-title">
          Structured learning &amp;
          <br />
          technical qualifications.
        </h2>
        <p className="section-subtitle-text">
          The academic institutions, coursework, and competitive milestones shaping my engineering fundamentals.
        </p>
      </div>

      <div className="academic-timeline-stack">
        {educationItems.map((item, idx) => (
          <motion.div
            key={item.title}
            className="timeline-qualification-card glass-panel"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
          >
            <div className="timeline-indicator-node">
              <span className="node-glow" />
            </div>
            <div className="qualification-content">
              <div className="qual-top-row">
                <h3 className="qual-title">{item.title}</h3>
                <span className="qual-badge font-mono">{item.badge}</span>
              </div>
              <h4 className="qual-institution">{item.institution}</h4>
              <ul className="qual-bullets font-mono">
                {item.bullets.map((b, i) => (
                  <li key={i}>
                    <i className="fas fa-arrow-right text-emerald" />
                    <span>
                      {b.text}
                      {b.strong && <strong>{b.strong}</strong>}
                      {b.suffix || ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="recognitions-strip glass-panel">
        <div className="clusters-header font-mono" style={{ marginBottom: 0 }}>
          <span className="clusters-title">
            <i className="fas fa-trophy text-emerald" /> Hackathon Wins &amp; Verified Credentials
          </span>
          <span className="clusters-count">&bull; Click any credential to inspect</span>
        </div>
        <div className="recognitions-grid">
          {recognitions.map((rec, idx) => (
            <button
              key={`${rec.title}-${idx}`}
              type="button"
              className="recognition-tile"
              onClick={() => onInspectRecognition(rec)}
            >
              <img src={rec.image} alt={rec.title} className="recognition-thumb" loading="lazy" decoding="async" />
              <div className="recognition-meta">
                <span className="recognition-kind font-mono">{rec.kind}</span>
                <div className="recognition-name">{rec.title}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
