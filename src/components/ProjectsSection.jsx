import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Layers } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioDataContext';
import '../styles/projects-loadmore.css';

const INITIAL_LIMIT = 3;

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'ai', label: 'AI / ML' },
  { key: 'web', label: 'Full-Stack' },
  { key: 'iot', label: 'Systems & IoT' },
];

export default function ProjectsSection({ onInspectProject }) {
  const { data } = usePortfolioData();
  const projects = data.projects || [];
  const [activeFilter, setActiveFilter] = useState('all');
  const [showAll, setShowAll] = useState(false);

  const counts = useMemo(
    () => ({
      all: projects.length,
      ai: projects.filter((p) => (p.categories || []).includes('ai')).length,
      web: projects.filter((p) => (p.categories || []).includes('web')).length,
      iot: projects.filter((p) => (p.categories || []).includes('iot')).length,
    }),
    [projects]
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => (p.categories || []).includes(activeFilter));
  }, [projects, activeFilter]);

  const visibleProjects = useMemo(
    () => (showAll ? filteredProjects : filteredProjects.slice(0, INITIAL_LIMIT)),
    [filteredProjects, showAll]
  );

  const hasMore = filteredProjects.length > INITIAL_LIMIT;
  const remainingCount = filteredProjects.length - INITIAL_LIMIT;

  const handleFilterChange = (filterKey) => {
    setActiveFilter(filterKey);
    setShowAll(false);
  };

  return (
    <section id="projects" className="projects-section">
      <div className="projects-section-header">
        <div>
          <span className="section-badge font-mono">Selected Work</span>
          <h2 className="section-main-title">Things I&apos;ve Built.</h2>
          <p className="section-subtitle-text">
            Production AI systems, web applications, and engineering tools built from scratch.
          </p>
        </div>
        <div className="projects-count-pill font-mono">
          <span>
            {visibleProjects.length} of {filteredProjects.length} Projects
          </span>
        </div>
      </div>

      <div className="project-filters-bar font-mono">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`filter-tab ${activeFilter === f.key ? 'active' : ''}`}
            onClick={() => handleFilterChange(f.key)}
          >
            {f.label} ({counts[f.key]})
          </button>
        ))}
      </div>

      <motion.div
        layout
        transition={{ layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
        className="projects-showcase-stack"
        id="projects-grid"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              layout
              key={project.id}
              className="browser-project-card glass-panel"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{
                duration: 0.32,
                delay:
                  showAll && index >= INITIAL_LIMIT
                    ? Math.min((index - INITIAL_LIMIT) * 0.045, 0.22)
                    : 0,
                ease: [0.16, 1, 0.3, 1],
                layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
              }}
            >
              <div className="project-info-col">
                <div>
                  <div className="project-status-row font-mono">
                    <span className="badge-featured font-mono">{project.badgeText}</span>
                    <span className="badge-year font-mono">{project.year}</span>
                  </div>
                  <h3 className="project-title" style={{ marginTop: '0.35rem' }}>
                    {project.title}
                  </h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tech-tags font-mono">
                    {project.techStack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-actions-row">
                  <a
                    href={project.primaryAction.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-primary"
                  >
                    <i className="fab fa-github" />
                    <span>{project.primaryAction.label}</span>
                  </a>

                  <button
                    type="button"
                    className="btn-action-secondary font-mono"
                    onClick={() => onInspectProject(project)}
                  >
                    <i className="fas fa-expand-alt text-emerald" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>

              <div
                className="browser-frame-col"
                onClick={() => onInspectProject(project)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -7;
                  const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
                  e.currentTarget.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.01)`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onInspectProject(project);
                }}
              >
                <div className="browser-window-header font-mono">
                  <div className="browser-dots">
                    <span className="control-dot dot-red" />
                    <span className="control-dot dot-yellow" />
                    <span className="control-dot dot-green" />
                  </div>
                  <div className="browser-url-pill">
                    <i className="fas fa-lock text-emerald" />
                    <span>{project.browserUrl}</span>
                  </div>
                  <div className="browser-nav-dots">•••</div>
                </div>
                <div className="browser-screenshot-viewport">
                  <img src={project.image} alt={project.title} loading="lazy" decoding="async" />
                  <span className="browser-inspect-hint">Click to enlarge</span>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence initial={false}>
        {hasMore && (
          <motion.div
            key="projects-load-more"
            layout
            className="projects-load-more-wrap"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1],
              layout: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
            }}
          >
            <motion.button
              type="button"
              className="projects-load-more-btn"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              aria-controls="projects-grid"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              {showAll ? (
                <>
                  <ChevronUp size={17} strokeWidth={2.2} className="projects-load-more-icon" aria-hidden="true" />
                  <span>Show Fewer Projects</span>
                </>
              ) : (
                <>
                  <Layers size={16} strokeWidth={2.1} className="projects-load-more-icon" aria-hidden="true" />
                  <span>Load All Projects (+{remainingCount} more)</span>
                  <ChevronDown size={17} strokeWidth={2.2} className="projects-load-more-icon" aria-hidden="true" />
                </>
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
