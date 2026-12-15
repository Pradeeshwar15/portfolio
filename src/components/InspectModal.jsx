import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InspectModal({ project, recognition, onClose }) {
  const isOpen = Boolean(project || recognition);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="inspect-modal-dialog"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
              <i className="fas fa-times" />
            </button>

            {project && (
              <div>
                <div className="project-status-row font-mono">
                  <span className="badge-featured font-mono">{project.badgeText}</span>
                  <span className="badge-year font-mono">&bull; {project.browserUrl}</span>
                </div>
                <h3 className="project-title" style={{ marginTop: '0.4rem' }}>
                  {project.title}
                </h3>
                <p className="project-description">{project.description}</p>

                <img src={project.image} alt={project.title} className="inspect-modal-img" />

                <div className="project-plus-features">
                  {project.highlights.map((item) => (
                    <span key={item} className="plus-pill font-mono">
                      <strong className="text-emerald">+</strong> {item}
                    </span>
                  ))}
                </div>

                <div className="project-tech-tags font-mono" style={{ marginTop: '0.75rem' }}>
                  {project.techStack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions-row">
                  <a
                    href={project.primaryAction.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-action-primary"
                  >
                    <span>{project.primaryAction.label}</span>
                    <i className="fas fa-arrow-up-right-from-square" />
                  </a>
                  <button type="button" className="btn-action-secondary" onClick={onClose}>
                    Close Preview
                  </button>
                </div>
              </div>
            )}

            {recognition && (
              <div>
                <span className="section-badge font-mono">&bull; VERIFIED CREDENTIAL</span>
                <h3 className="project-title" style={{ marginTop: '0.25rem' }}>
                  {recognition.title}
                </h3>
                <p className="font-mono text-emerald" style={{ fontSize: '0.82rem' }}>
                  {recognition.kind}
                </p>
                <img
                  src={recognition.image}
                  alt={recognition.title}
                  className="inspect-modal-img"
                  style={{ objectFit: 'contain', background: '#020409' }}
                />
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
