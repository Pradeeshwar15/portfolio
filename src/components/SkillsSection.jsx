import { motion } from 'framer-motion';
import { ECOSYSTEM_CLUSTERS } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="skills-ecosystem-section">
      <div className="section-tag-header">
        <span className="section-badge font-mono">Skills &amp; Stack</span>
        <h2 className="section-main-title">Technology &amp; Tools.</h2>
        <p className="section-subtitle-text">
          Core languages, AI frameworks, and infrastructure I use to ship fast, reliable software.
        </p>
      </div>

      <motion.div
        className="ecosystem-clusters-card glass-panel"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <div className="clusters-3col-grid">
          {ECOSYSTEM_CLUSTERS.map((cluster) => (
            <div key={cluster.title} className="cluster-col">
              <div className="cluster-col-header font-mono">
                <span>
                  <i className={cluster.icon} /> {cluster.title}
                </span>
              </div>
              <div className="cluster-items-list font-mono">
                {cluster.items.map((item) => (
                  <div key={item.name} className="cluster-pill">
                    <span>
                      <i className={item.icon} /> {item.name}
                    </span>
                    <span className={`pill-prof ${item.highlight ? 'text-emerald' : ''}`}>{item.prof}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="ecosystem-quote-box font-mono">
        <blockquote className="quote-text">&ldquo;Always learning. Always building. Always evolving.&rdquo;</blockquote>
        <span className="quote-author font-mono">PRADEESHWAR S</span>
      </div>
    </section>
  );
}
