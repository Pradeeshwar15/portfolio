import { useState } from 'react';
import { ArrowDown, ArrowUp, CopyPlus, Plus, Trash2 } from 'lucide-react';

const CATEGORY_OPTIONS = [
  { key: 'ai', label: 'AI / ML' },
  { key: 'web', label: 'Full-Stack' },
  { key: 'iot', label: 'Systems & IoT' },
];

function createBlankProject() {
  const id = `project-${Date.now().toString(36)}`;
  return {
    id,
    badgeText: 'New Build',
    year: String(new Date().getFullYear()),
    categoryLabel: 'Full-Stack • AI System',
    categories: ['ai', 'web'],
    title: 'Untitled Project',
    description: 'Describe what this project solves, its architecture, and measurable results.',
    highlights: ['Key architecture highlight', 'Measurable impact or latency metric'],
    techStack: ['React', 'FastAPI', 'Python'],
    browserUrl: `${id}.vercel.app`,
    image: '/proj/pravix.webp',
    primaryAction: { label: 'View Code', url: 'https://github.com/Pradeeshwar15' },
  };
}

export default function ProjectsEditor({ projects, onChange }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [confirmDeleteIdx, setConfirmDeleteIdx] = useState(null);

  const safeIdx = Math.min(selectedIdx, Math.max(0, projects.length - 1));
  const current = projects[safeIdx];

  const updateProjectAt = (idx, patch) => {
    const next = projects.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    onChange(next);
  };

  const moveProject = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= projects.length) return;
    const copy = [...projects];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    onChange(copy);
    setSelectedIdx(target);
  };

  const addProject = () => {
    const created = createBlankProject();
    onChange([created, ...projects]);
    setSelectedIdx(0);
    setConfirmDeleteIdx(null);
  };

  const duplicateProject = (idx) => {
    const src = projects[idx];
    if (!src) return;
    const dup = {
      ...src,
      id: `${src.id}-copy-${Date.now().toString(36).slice(-3)}`,
      title: `${src.title} (Copy)`,
    };
    const next = [...projects];
    next.splice(idx + 1, 0, dup);
    onChange(next);
    setSelectedIdx(idx + 1);
  };

  const deleteProject = (idx) => {
    if (confirmDeleteIdx !== idx) {
      setConfirmDeleteIdx(idx);
      return;
    }
    const next = projects.filter((_, i) => i !== idx);
    onChange(next);
    setConfirmDeleteIdx(null);
    setSelectedIdx(Math.max(0, idx - 1));
  };

  const toggleCategory = (catKey) => {
    if (!current) return;
    const existing = current.categories || [];
    const nextCats = existing.includes(catKey)
      ? existing.filter((k) => k !== catKey)
      : [...existing, catKey];
    updateProjectAt(safeIdx, { categories: nextCats.length ? nextCats : [catKey] });
  };

  return (
    <div className="admin-panel-card glass-panel">
      <div className="admin-panel-header">
        <div>
          <h2>Projects ({projects.length})</h2>
          <p>Top 3 projects appear before the Load All Projects toggle. Reorder or add builds anytime.</p>
        </div>
        <button type="button" className="admin-action-btn primary" onClick={addProject}>
          <Plus size={15} />
          <span>Add New Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="admin-notice">No projects yet. Click &ldquo;Add New Project&rdquo; to create your first build.</div>
      ) : (
        <div className="admin-split-grid">
          <div className="admin-list-sidebar" role="list">
            {projects.map((proj, idx) => (
              <div
                key={proj.id || idx}
                role="listitem"
                className={`admin-list-item ${idx === safeIdx ? 'active' : ''}`}
                onClick={() => {
                  setSelectedIdx(idx);
                  setConfirmDeleteIdx(null);
                }}
              >
                <div className="admin-list-item-main">
                  <div className="admin-list-item-title">
                    {idx < 3 ? `#${idx + 1} • ` : ''}
                    {proj.title}
                  </div>
                  <div className="admin-list-item-meta font-mono">
                    {proj.year} • {(proj.categories || []).join(', ')}
                  </div>
                </div>
                <div className="admin-mini-controls" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    className="admin-icon-btn"
                    title="Move up"
                    disabled={idx === 0}
                    onClick={() => moveProject(idx, -1)}
                  >
                    <ArrowUp size={13} />
                  </button>
                  <button
                    type="button"
                    className="admin-icon-btn"
                    title="Move down"
                    disabled={idx === projects.length - 1}
                    onClick={() => moveProject(idx, 1)}
                  >
                    <ArrowDown size={13} />
                  </button>
                  <button
                    type="button"
                    className="admin-icon-btn"
                    title="Duplicate"
                    onClick={() => duplicateProject(idx)}
                  >
                    <CopyPlus size={13} />
                  </button>
                  <button
                    type="button"
                    className="admin-icon-btn danger"
                    title={confirmDeleteIdx === idx ? 'Click again to confirm delete' : 'Delete project'}
                    onClick={() => deleteProject(idx)}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {current && (
            <div className="admin-subcard">
              {confirmDeleteIdx === safeIdx && (
                <div className="admin-error-msg font-mono">
                  Click the trash icon once more to permanently delete &ldquo;{current.title}&rdquo;.
                </div>
              )}

              <div className="admin-form-grid">
                <label className="admin-field">
                  <span className="admin-label font-mono">Project Title</span>
                  <input
                    className="admin-input"
                    value={current.title || ''}
                    onChange={(e) => updateProjectAt(safeIdx, { title: e.target.value })}
                  />
                </label>

                <label className="admin-field">
                  <span className="admin-label font-mono">Badge Text</span>
                  <input
                    className="admin-input"
                    value={current.badgeText || ''}
                    onChange={(e) => updateProjectAt(safeIdx, { badgeText: e.target.value })}
                  />
                </label>

                <label className="admin-field">
                  <span className="admin-label font-mono">Year / Status</span>
                  <input
                    className="admin-input"
                    value={current.year || ''}
                    onChange={(e) => updateProjectAt(safeIdx, { year: e.target.value })}
                  />
                </label>

                <label className="admin-field">
                  <span className="admin-label font-mono">Category Subtitle</span>
                  <input
                    className="admin-input"
                    value={current.categoryLabel || ''}
                    onChange={(e) => updateProjectAt(safeIdx, { categoryLabel: e.target.value })}
                  />
                </label>

                <div className="admin-field full">
                  <span className="admin-label font-mono">Filter Categories</span>
                  <div className="admin-chip-row">
                    {CATEGORY_OPTIONS.map((opt) => {
                      const selected = (current.categories || []).includes(opt.key);
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          className={`admin-chip-toggle font-mono ${selected ? 'selected' : ''}`}
                          onClick={() => toggleCategory(opt.key)}
                        >
                          {selected ? '✓ ' : '+ '}
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <label className="admin-field full">
                  <span className="admin-label font-mono">Summary Description</span>
                  <textarea
                    className="admin-textarea"
                    value={current.description || ''}
                    onChange={(e) => updateProjectAt(safeIdx, { description: e.target.value })}
                  />
                </label>

                <label className="admin-field full">
                  <span className="admin-label font-mono">Key Highlights (One per line)</span>
                  <textarea
                    className="admin-textarea"
                    value={(current.highlights || []).join('\n')}
                    onChange={(e) =>
                      updateProjectAt(safeIdx, {
                        highlights: e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </label>

                <label className="admin-field full">
                  <span className="admin-label font-mono">Tech Stack (Comma-separated)</span>
                  <input
                    className="admin-input"
                    value={(current.techStack || []).join(', ')}
                    onChange={(e) =>
                      updateProjectAt(safeIdx, {
                        techStack: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </label>

                <label className="admin-field">
                  <span className="admin-label font-mono">Browser Mockup Domain</span>
                  <input
                    className="admin-input"
                    value={current.browserUrl || ''}
                    onChange={(e) => updateProjectAt(safeIdx, { browserUrl: e.target.value })}
                  />
                </label>

                <label className="admin-field">
                  <span className="admin-label font-mono">Cover Image Path / URL</span>
                  <input
                    className="admin-input"
                    value={current.image || ''}
                    onChange={(e) => updateProjectAt(safeIdx, { image: e.target.value })}
                  />
                </label>

                <label className="admin-field">
                  <span className="admin-label font-mono">Action Button Label</span>
                  <input
                    className="admin-input"
                    value={current.primaryAction?.label || ''}
                    onChange={(e) =>
                      updateProjectAt(safeIdx, {
                        primaryAction: { ...(current.primaryAction || {}), label: e.target.value },
                      })
                    }
                  />
                </label>

                <label className="admin-field">
                  <span className="admin-label font-mono">Action URL (GitHub / Live Demo)</span>
                  <input
                    className="admin-input"
                    value={current.primaryAction?.url || ''}
                    onChange={(e) =>
                      updateProjectAt(safeIdx, {
                        primaryAction: { ...(current.primaryAction || {}), url: e.target.value },
                      })
                    }
                  />
                </label>

                {current.image && (
                  <div className="admin-field full">
                    <span className="admin-label font-mono">Preview Image</span>
                    <img src={current.image} alt={current.title} className="admin-thumb-preview" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
