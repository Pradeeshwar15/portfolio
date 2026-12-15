import { motion } from 'framer-motion';
import { ECOSYSTEM_CLUSTERS, TECH_STACK_BOXES } from '../data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="skills-ecosystem-section">
      <div className="section-tag-header">
        <span className="section-badge font-mono">&bull; TECHNOLOGY &amp; EXPERTISE</span>
        <h2 className="section-main-title">BEYOND THE CODE.</h2>
        <p className="section-subtitle-text">
          An evolving collection of technologies, tools, and frameworks I use to transform ideas into functional,
          low-latency digital experiences.
        </p>
      </div>

      <motion.div
        className="tech-production-grid font-mono"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        {TECH_STACK_BOXES.map((tech) => (
          <div key={tech.name} className="tech-box">
            <span className="tech-name">
              <i className={`${tech.icon} ${tech.colorClass}`} /> {tech.name}
            </span>
            <span className={`tech-level ${tech.levelHighlight ? 'text-emerald' : ''}`}>{tech.level}</span>
          </div>
        ))}
      </motion.div>

      <motion.div
        className="ecosystem-clusters-card glass-panel"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="clusters-header font-mono">
          <span className="clusters-title">
            <i className="fas fa-network-wired text-emerald" /> Live Technology Ecosystem
          </span>
          <span className="clusters-count">&bull; 3 Connected Clusters &bull; 14 Production Technologies</span>
        </div>

        <div className="clusters-3col-grid">
          {ECOSYSTEM_CLUSTERS.map((cluster) => (
            <div key={cluster.title} className="cluster-col">
              <div className="cluster-col-header font-mono">
                <span>
                  <i className={cluster.icon} /> {cluster.title}
                </span>
                <span className="module-count">{cluster.modules}</span>
              </div>
              <div className="cluster-items-list font-mono">
                {cluster.items.map((item) => (
                  <div key={item.name} className="cluster-pill">
                    <span>
                      <i className={item.icon} /> {item.name}
                    </span>
                    <span className={`pill-prof ${item.highlight ? 'text-emerald' : ''}`}>&bull; {item.prof}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pipeline-status-bar font-mono">
          <div className="pipeline-code">
            <span className="pipe-dots">•••</span>
            <span className="pipe-cmd">
              pipeline: <strong>git push origin main</strong> &rarr; <strong>vercel deploy: ready</strong>
            </span>
          </div>
          <span className="pipe-live-status text-emerald">
            <i className="fas fa-circle-check" /> Zero Downtime Deployment
          </span>
        </div>
      </motion.div>

      <div className="ecosystem-quote-box font-mono">
        <blockquote className="quote-text">&ldquo;Always learning. Always building. Always evolving.&rdquo;</blockquote>
        <span className="quote-author font-mono">TECHNOLOGY KEEPS EVOLVING, AND SO DO I.</span>
      </div>
    </section>
  );
}
