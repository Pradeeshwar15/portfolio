import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';

const ICON_OPTIONS = ['code', 'bot', 'workflow', 'sparkles', 'cpu', 'rocket'];
const ACCENT_OPTIONS = ['cyan', 'violet', 'emerald'];

export function ServicesEditor({ services, servicesMeta, onChangeServices, onChangeMeta }) {
  const addService = () => {
    const id = `service-${Date.now().toString(36)}`;
    onChangeServices([
      ...services,
      {
        id,
        title: 'New AI / Engineering Service',
        badge: 'CUSTOM',
        icon: 'sparkles',
        accent: 'cyan',
        description: 'Describe the client outcome, architecture, and delivery approach.',
        deliverables: ['Deliverable 1', 'Deliverable 2', 'Deliverable 3'],
        engagement: 'Project / Retainer',
      },
    ]);
  };

  const updateService = (idx, patch) => {
    onChangeServices(services.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const moveService = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= services.length) return;
    const copy = [...services];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChangeServices(copy);
  };

  const removeService = (idx) => {
    onChangeServices(services.filter((_, i) => i !== idx));
  };

  return (
    <div className="admin-panel-card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="admin-panel-header" style={{ marginBottom: 0 }}>
        <div>
          <h2>Services ({services.length})</h2>
          <p>Manage Freelancing, AI Agents, Automations, and consulting offerings.</p>
        </div>
        <button type="button" className="admin-action-btn primary" onClick={addService}>
          <Plus size={15} />
          <span>Add Service</span>
        </button>
      </div>

      <div className="admin-subcard">
        <div className="admin-form-grid">
          <label className="admin-field">
            <span className="admin-label font-mono">Section Tag</span>
            <input
              className="admin-input"
              value={servicesMeta.badge || ''}
              onChange={(e) => onChangeMeta({ badge: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span className="admin-label font-mono">Section Title</span>
            <input
              className="admin-input"
              value={servicesMeta.title || ''}
              onChange={(e) => onChangeMeta({ title: e.target.value })}
            />
          </label>
          <label className="admin-field full">
            <span className="admin-label font-mono">Section Subtitle</span>
            <input
              className="admin-input"
              value={servicesMeta.subtitle || ''}
              onChange={(e) => onChangeMeta({ subtitle: e.target.value })}
            />
          </label>
        </div>
      </div>

      {services.map((srv, idx) => (
        <div key={srv.id || idx} className="admin-subcard">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
            <strong style={{ color: '#f8fafc' }}>{srv.title}</strong>
            <div className="admin-mini-controls">
              <button
                type="button"
                className="admin-icon-btn"
                disabled={idx === 0}
                onClick={() => moveService(idx, -1)}
              >
                <ArrowUp size={13} />
              </button>
              <button
                type="button"
                className="admin-icon-btn"
                disabled={idx === services.length - 1}
                onClick={() => moveService(idx, 1)}
              >
                <ArrowDown size={13} />
              </button>
              <button type="button" className="admin-icon-btn danger" onClick={() => removeService(idx)}>
                <Trash2 size={13} />
              </button>
            </div>
          </div>

          <div className="admin-form-grid">
            <label className="admin-field">
              <span className="admin-label font-mono">Service Title</span>
              <input
                className="admin-input"
                value={srv.title || ''}
                onChange={(e) => updateService(idx, { title: e.target.value })}
              />
            </label>
            <label className="admin-field">
              <span className="admin-label font-mono">Badge Pill</span>
              <input
                className="admin-input"
                value={srv.badge || ''}
                onChange={(e) => updateService(idx, { badge: e.target.value })}
              />
            </label>
            <label className="admin-field">
              <span className="admin-label font-mono">Icon</span>
              <select
                className="admin-select"
                value={srv.icon || 'code'}
                onChange={(e) => updateService(idx, { icon: e.target.value })}
              >
                {ICON_OPTIONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </label>
            <label className="admin-field">
              <span className="admin-label font-mono">Accent Glow</span>
              <select
                className="admin-select"
                value={srv.accent || 'cyan'}
                onChange={(e) => updateService(idx, { accent: e.target.value })}
              >
                {ACCENT_OPTIONS.map((ac) => (
                  <option key={ac} value={ac}>
                    {ac}
                  </option>
                ))}
              </select>
            </label>
            <label className="admin-field full">
              <span className="admin-label font-mono">Engagement Model</span>
              <input
                className="admin-input"
                value={srv.engagement || ''}
                onChange={(e) => updateService(idx, { engagement: e.target.value })}
              />
            </label>
            <label className="admin-field full">
              <span className="admin-label font-mono">Description</span>
              <textarea
                className="admin-textarea"
                style={{ minHeight: '72px' }}
                value={srv.description || ''}
                onChange={(e) => updateService(idx, { description: e.target.value })}
              />
            </label>
            <label className="admin-field full">
              <span className="admin-label font-mono">Deliverables (One per line)</span>
              <textarea
                className="admin-textarea"
                style={{ minHeight: '72px' }}
                value={(srv.deliverables || []).join('\n')}
                onChange={(e) =>
                  updateService(idx, {
                    deliverables: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
              />
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EducationSkillsEditor({
  educationItems,
  recognitions,
  ecosystemClusters,
  skillsQuote,
  onChangeEducation,
  onChangeRecognitions,
  onChangeClusters,
  onChangeQuote,
}) {
  const addRecognition = () => {
    onChangeRecognitions([
      {
        title: 'New Award / Certification',
        kind: 'Winner • 2026',
        image: '/cert/winner_srm_iort.webp',
      },
      ...recognitions,
    ]);
  };

  return (
    <div className="admin-panel-card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
      <div className="admin-panel-header" style={{ marginBottom: 0 }}>
        <div>
          <h2>Education, Awards &amp; Tech Stack</h2>
          <p>Edit academic qualifications, hackathon recognitions, skill proficiency pills, and signature quote.</p>
        </div>
      </div>

      <div className="admin-subcard">
        <span className="admin-label font-mono">Education &amp; Leadership Milestones</span>
        {educationItems.map((edu, idx) => (
          <div key={idx} className="admin-subcard">
            <div className="admin-form-grid">
              <label className="admin-field">
                <span className="admin-label font-mono">Qualification Title</span>
                <input
                  className="admin-input"
                  value={edu.title || ''}
                  onChange={(e) =>
                    onChangeEducation(educationItems.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)))
                  }
                />
              </label>
              <label className="admin-field">
                <span className="admin-label font-mono">Year Badge</span>
                <input
                  className="admin-input"
                  value={edu.badge || ''}
                  onChange={(e) =>
                    onChangeEducation(educationItems.map((x, i) => (i === idx ? { ...x, badge: e.target.value } : x)))
                  }
                />
              </label>
              <label className="admin-field full">
                <span className="admin-label font-mono">Institution</span>
                <input
                  className="admin-input"
                  value={edu.institution || ''}
                  onChange={(e) =>
                    onChangeEducation(
                      educationItems.map((x, i) => (i === idx ? { ...x, institution: e.target.value } : x))
                    )
                  }
                />
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-subcard">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="admin-label font-mono">Hackathon Wins &amp; Credentials ({recognitions.length})</span>
          <button type="button" className="admin-action-btn" onClick={addRecognition}>
            <Plus size={14} />
            <span>Add Credential</span>
          </button>
        </div>
        <div className="admin-form-grid">
          {recognitions.map((rec, idx) => (
            <div key={idx} className="admin-subcard">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '0.88rem', color: '#f8fafc' }}>{rec.title}</strong>
                <button
                  type="button"
                  className="admin-icon-btn danger"
                  onClick={() => onChangeRecognitions(recognitions.filter((_, i) => i !== idx))}
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <input
                className="admin-input"
                placeholder="Title"
                value={rec.title || ''}
                onChange={(e) =>
                  onChangeRecognitions(recognitions.map((r, i) => (i === idx ? { ...r, title: e.target.value } : r)))
                }
              />
              <input
                className="admin-input"
                placeholder="Kind / Place"
                value={rec.kind || ''}
                onChange={(e) =>
                  onChangeRecognitions(recognitions.map((r, i) => (i === idx ? { ...r, kind: e.target.value } : r)))
                }
              />
              <input
                className="admin-input"
                placeholder="Image URL"
                value={rec.image || ''}
                onChange={(e) =>
                  onChangeRecognitions(recognitions.map((r, i) => (i === idx ? { ...r, image: e.target.value } : r)))
                }
              />
            </div>
          ))}
        </div>
      </div>

      <div className="admin-subcard">
        <span className="admin-label font-mono">Skills Ecosystem Clusters</span>
        {ecosystemClusters.map((cluster, cIdx) => (
          <div key={cIdx} className="admin-subcard">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong style={{ color: '#00f3ff' }}>{cluster.title}</strong>
              <button
                type="button"
                className="admin-action-btn"
                onClick={() =>
                  onChangeClusters(
                    ecosystemClusters.map((cl, i) =>
                      i === cIdx
                        ? {
                            ...cl,
                            items: [
                              ...(cl.items || []),
                              { name: 'New Tool', icon: 'fas fa-code text-cyan', prof: 'Proficient' },
                            ],
                          }
                        : cl
                    )
                  )
                }
              >
                <Plus size={13} />
                <span>Add Skill</span>
              </button>
            </div>
            {(cluster.items || []).map((item, iIdx) => (
              <div key={iIdx} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <input
                  className="admin-input"
                  style={{ flex: '1 1 180px' }}
                  value={item.name || ''}
                  onChange={(e) =>
                    onChangeClusters(
                      ecosystemClusters.map((cl, idx) =>
                        idx === cIdx
                          ? {
                              ...cl,
                              items: cl.items.map((it, j) => (j === iIdx ? { ...it, name: e.target.value } : it)),
                            }
                          : cl
                      )
                    )
                  }
                />
                <input
                  className="admin-input"
                  style={{ flex: '0 1 150px' }}
                  value={item.prof || ''}
                  onChange={(e) =>
                    onChangeClusters(
                      ecosystemClusters.map((cl, idx) =>
                        idx === cIdx
                          ? {
                              ...cl,
                              items: cl.items.map((it, j) => (j === iIdx ? { ...it, prof: e.target.value } : it)),
                            }
                          : cl
                      )
                    )
                  }
                />
                <button
                  type="button"
                  className="admin-icon-btn danger"
                  onClick={() =>
                    onChangeClusters(
                      ecosystemClusters.map((cl, idx) =>
                        idx === cIdx ? { ...cl, items: cl.items.filter((_, j) => j !== iIdx) } : cl
                      )
                    )
                  }
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="admin-subcard">
        <span className="admin-label font-mono">Signature Quote Box</span>
        <div className="admin-form-grid">
          <label className="admin-field">
            <span className="admin-label font-mono">Quote Text</span>
            <input
              className="admin-input"
              value={skillsQuote.text || ''}
              onChange={(e) => onChangeQuote({ text: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span className="admin-label font-mono">Author Signature</span>
            <input
              className="admin-input"
              value={skillsQuote.author || ''}
              onChange={(e) => onChangeQuote({ author: e.target.value })}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
