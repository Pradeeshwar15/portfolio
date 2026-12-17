import { motion } from 'framer-motion';
import { usePortfolioData } from '../context/PortfolioDataContext';

export default function SkillsSection() {
  const { data } = usePortfolioData();
  const ecosystemClusters = data.ecosystemClusters || [];
  const skillsQuote = data.skillsQuote || {};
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
          {ecosystemClusters.map((cluster, idx) => (
            <div key={`${cluster.title}-${idx}`} className="cluster-col">
              <div className="cluster-col-header font-mono">
                <span>
                  <i className={cluster.icon} /> {cluster.title}
                </span>
              </div>
              <div className="cluster-items-list font-mono">
                {(cluster.items || []).map((item, iIdx) => (
                  <div key={`${item.name}-${iIdx}`} className="cluster-pill">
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
        <blockquote className="quote-text">&ldquo;{skillsQuote.text || 'Always learning. Always building. Always evolving.'}&rdquo;</blockquote>
        <span className="quote-author font-mono">{skillsQuote.author || 'PRADEESHWAR S'}</span>
      </div>
    </section>
  );
}
