import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, PROFILE, PROJECTS } from '../data/portfolioData';

export default function CommandPalette({ open, onClose, onCopy, onSelectProject }) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = useMemo(() => {
    const navActions = NAV_LINKS.map((link) => ({
      id: `nav-${link.id}`,
      label: `Jump to ${link.label}`,
      group: 'SECTION',
      icon: 'fas fa-compass text-emerald',
      run: () => {
        document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      },
    }));

    const quickActions = [
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'CLIPBOARD',
        icon: 'fas fa-copy text-emerald',
        run: () => {
          onCopy(PROFILE.email, 'Email address copied to clipboard!');
          onClose();
        },
      },
      {
        id: 'open-resume',
        label: 'Download / View ATS Resume PDF',
        group: 'DOCUMENT',
        icon: 'fas fa-file-pdf text-cyan',
        run: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile (#OpenToWork)',
        group: 'SOCIAL',
        icon: 'fab fa-linkedin text-cyan',
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub Lab (Pradeeshwar15)',
        group: 'SOCIAL',
        icon: 'fab fa-github text-white',
        run: () => {
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const projectActions = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Inspect Project: ${p.title}`,
      group: 'BUILD',
      icon: 'fas fa-cube text-emerald',
      run: () => {
        onSelectProject(p);
        onClose();
      },
    }));

    const all = [...quickActions, ...navActions, ...projectActions];
    const q = query.trim().toLowerCase();
    if (!q) return all.slice(0, 9);
    return all.filter(
      (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [query, onClose, onCopy, onSelectProject]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="command-palette-dialog"
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cmd-input-row">
              <i className="fas fa-search text-emerald" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section, or project name..."
              />
              <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                ESC
              </span>
            </div>

            <div className="cmd-results">
              {actions.length === 0 ? (
                <div style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  No matching commands or builds.
                </div>
              ) : (
                actions.map((action) => (
                  <button
                    key={action.id}
                    type="button"
                    className="cmd-item"
                    onClick={action.run}
                  >
                    <span className="cmd-item-left">
                      <i className={action.icon} />
                      <span>{action.label}</span>
                    </span>
                    <span className="cmd-item-group">{action.group}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
