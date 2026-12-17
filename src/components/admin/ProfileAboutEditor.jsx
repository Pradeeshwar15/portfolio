import { Plus, Trash2 } from 'lucide-react';

export function HeroIdentityEditor({ profile, hero, contact, onChangeProfile, onChangeHero, onChangeContact }) {
  return (
    <div className="admin-panel-card glass-panel">
      <div className="admin-panel-header">
        <div>
          <h2>Hero, Identity &amp; Contact Channels</h2>
          <p>Updates the hero intro, navbar identity, LinkedIn/GitHub/email links, and footer lanyard card.</p>
        </div>
      </div>

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-label font-mono">Full Name</span>
          <input
            className="admin-input"
            value={profile.name || ''}
            onChange={(e) => onChangeProfile({ name: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Availability Badge</span>
          <input
            className="admin-input"
            value={profile.badge || ''}
            onChange={(e) => onChangeProfile({ badge: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Hero First Name</span>
          <input
            className="admin-input"
            value={profile.shortName || ''}
            onChange={(e) => onChangeProfile({ shortName: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Hero Last Initial / Surname</span>
          <input
            className="admin-input"
            value={profile.surname || ''}
            onChange={(e) => onChangeProfile({ surname: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Hero Greeting</span>
          <input
            className="admin-input"
            value={hero.greeting || ''}
            onChange={(e) => onChangeHero({ greeting: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Primary Role</span>
          <input
            className="admin-input"
            value={profile.role || ''}
            onChange={(e) => onChangeProfile({ role: e.target.value })}
          />
        </label>

        <label className="admin-field full">
          <span className="admin-label font-mono">Hero Intro Summary</span>
          <textarea
            className="admin-textarea"
            value={hero.summary || ''}
            onChange={(e) => onChangeHero({ summary: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Navbar / Lanyard Subtitle</span>
          <input
            className="admin-input"
            value={profile.subtitle || ''}
            onChange={(e) => onChangeProfile({ subtitle: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Lanyard Status Pill</span>
          <input
            className="admin-input"
            value={contact.lanyardTag || ''}
            onChange={(e) => onChangeContact({ lanyardTag: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Email Address</span>
          <input
            className="admin-input"
            value={profile.email || ''}
            onChange={(e) => onChangeProfile({ email: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Phone Display</span>
          <input
            className="admin-input"
            value={profile.phone || ''}
            onChange={(e) =>
              onChangeProfile({
                phone: e.target.value,
                phoneHref: e.target.value.replace(/\s+/g, ''),
              })
            }
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Location</span>
          <input
            className="admin-input"
            value={profile.location || ''}
            onChange={(e) => onChangeProfile({ location: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Timezone</span>
          <input
            className="admin-input"
            value={profile.timezone || ''}
            onChange={(e) => onChangeProfile({ timezone: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Institution</span>
          <input
            className="admin-input"
            value={profile.institution || ''}
            onChange={(e) => onChangeProfile({ institution: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Degree &amp; CGPA</span>
          <input
            className="admin-input"
            value={profile.degree || ''}
            onChange={(e) => onChangeProfile({ degree: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">GitHub URL</span>
          <input
            className="admin-input"
            value={profile.github || ''}
            onChange={(e) => onChangeProfile({ github: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">LinkedIn URL</span>
          <input
            className="admin-input"
            value={profile.linkedin || ''}
            onChange={(e) => onChangeProfile({ linkedin: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Resume PDF Path / URL</span>
          <input
            className="admin-input"
            value={profile.resumeUrl || ''}
            onChange={(e) => onChangeProfile({ resumeUrl: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Contact Section Headline</span>
          <textarea
            className="admin-textarea"
            style={{ minHeight: '64px' }}
            value={contact.headline || ''}
            onChange={(e) => onChangeContact({ headline: e.target.value })}
          />
        </label>

        <label className="admin-field full">
          <span className="admin-label font-mono">Contact Subtitle</span>
          <textarea
            className="admin-textarea"
            style={{ minHeight: '70px' }}
            value={contact.subtitle || ''}
            onChange={(e) => onChangeContact({ subtitle: e.target.value })}
          />
        </label>
      </div>
    </div>
  );
}

export function AboutHighlightsEditor({
  about,
  impactMetrics,
  pillarTabs,
  trajectoryPhases,
  onChangeAbout,
  onChangeMetrics,
  onChangePillars,
  onChangeTrajectory,
}) {
  const paragraphs = about.paragraphs || [];

  const updateParagraph = (idx, text) => {
    const next = paragraphs.map((p, i) => (i === idx ? text : p));
    onChangeAbout({ paragraphs: next });
  };

  const addParagraph = () => {
    onChangeAbout({ paragraphs: [...paragraphs, 'New engineering background paragraph...'] });
  };

  const removeParagraph = (idx) => {
    onChangeAbout({ paragraphs: paragraphs.filter((_, i) => i !== idx) });
  };

  return (
    <div className="admin-panel-card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="admin-panel-header" style={{ marginBottom: 0 }}>
        <div>
          <h2>About Summary, Metrics &amp; Engineering Journey</h2>
          <p>Edit your About headline, summary paragraphs, 4 highlight counters, focus pillars, and trajectory.</p>
        </div>
      </div>

      <div className="admin-form-grid">
        <label className="admin-field">
          <span className="admin-label font-mono">Section Badge</span>
          <input
            className="admin-input"
            value={about.badge || ''}
            onChange={(e) => onChangeAbout({ badge: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">Focus Card Heading</span>
          <input
            className="admin-input"
            value={about.focusHeading || ''}
            onChange={(e) => onChangeAbout({ focusHeading: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">About Headline (Enter for line break)</span>
          <textarea
            className="admin-textarea"
            style={{ minHeight: '72px' }}
            value={about.headline || ''}
            onChange={(e) => onChangeAbout({ headline: e.target.value })}
          />
        </label>

        <label className="admin-field">
          <span className="admin-label font-mono">About Intro Subtitle</span>
          <textarea
            className="admin-textarea"
            style={{ minHeight: '72px' }}
            value={about.subtitle || ''}
            onChange={(e) => onChangeAbout({ subtitle: e.target.value })}
          />
        </label>
      </div>

      <div className="admin-subcard">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="admin-label font-mono">About Summary Paragraphs</span>
          <button type="button" className="admin-action-btn" onClick={addParagraph}>
            <Plus size={14} />
            <span>Add Paragraph</span>
          </button>
        </div>
        {paragraphs.map((para, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
            <textarea
              className="admin-textarea"
              value={para}
              onChange={(e) => updateParagraph(idx, e.target.value)}
            />
            {paragraphs.length > 1 && (
              <button
                type="button"
                className="admin-icon-btn danger"
                title="Remove paragraph"
                onClick={() => removeParagraph(idx)}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="admin-subcard">
        <span className="admin-label font-mono">Key Highlight Counters (4 Cards)</span>
        <div className="admin-form-grid">
          {impactMetrics.map((metric, idx) => (
            <div key={idx} className="admin-subcard" style={{ gap: '0.6rem' }}>
              <input
                className="admin-input"
                placeholder="Value (e.g. 3+)"
                value={metric.value || ''}
                onChange={(e) =>
                  onChangeMetrics(impactMetrics.map((m, i) => (i === idx ? { ...m, value: e.target.value } : m)))
                }
              />
              <input
                className="admin-input"
                placeholder="Metric Label"
                value={metric.label || ''}
                onChange={(e) =>
                  onChangeMetrics(impactMetrics.map((m, i) => (i === idx ? { ...m, label: e.target.value } : m)))
                }
              />
            </div>
          ))}
        </div>
      </div>

      <div className="admin-subcard">
        <span className="admin-label font-mono">Core Focus Pillars ({pillarTabs.length})</span>
        {pillarTabs.map((tab, idx) => (
          <div key={tab.key || idx} className="admin-subcard">
            <div className="admin-form-grid">
              <label className="admin-field">
                <span className="admin-label font-mono">Tab Label</span>
                <input
                  className="admin-input"
                  value={tab.label || ''}
                  onChange={(e) =>
                    onChangePillars(pillarTabs.map((t, i) => (i === idx ? { ...t, label: e.target.value } : t)))
                  }
                />
              </label>
              <label className="admin-field">
                <span className="admin-label font-mono">Panel Title</span>
                <input
                  className="admin-input"
                  value={tab.title || ''}
                  onChange={(e) =>
                    onChangePillars(pillarTabs.map((t, i) => (i === idx ? { ...t, title: e.target.value } : t)))
                  }
                />
              </label>
              <label className="admin-field full">
                <span className="admin-label font-mono">Description</span>
                <textarea
                  className="admin-textarea"
                  style={{ minHeight: '72px' }}
                  value={tab.desc || ''}
                  onChange={(e) =>
                    onChangePillars(pillarTabs.map((t, i) => (i === idx ? { ...t, desc: e.target.value } : t)))
                  }
                />
              </label>
              <label className="admin-field full">
                <span className="admin-label font-mono">Tags (Comma-separated)</span>
                <input
                  className="admin-input"
                  value={(tab.tags || []).join(', ')}
                  onChange={(e) =>
                    onChangePillars(
                      pillarTabs.map((t, i) =>
                        i === idx
                          ? {
                              ...t,
                              tags: e.target.value
                                .split(',')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            }
                          : t
                      )
                    )
                  }
                />
              </label>
            </div>
          </div>
        ))}
      </div>

      <div className="admin-subcard">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span className="admin-label font-mono">Engineering Journey Phases</span>
          <input
            className="admin-input"
            style={{ maxWidth: '220px' }}
            value={about.trajectoryRange || ''}
            onChange={(e) => onChangeAbout({ trajectoryRange: e.target.value })}
            placeholder="2023 — Present"
          />
        </div>
        <div className="admin-form-grid">
          {trajectoryPhases.map((phase, idx) => (
            <div key={idx} className="admin-subcard">
              <div className="admin-form-grid">
                <input
                  className="admin-input"
                  placeholder="Phase Tag"
                  value={phase.number || ''}
                  onChange={(e) =>
                    onChangeTrajectory(
                      trajectoryPhases.map((p, i) => (i === idx ? { ...p, number: e.target.value } : p))
                    )
                  }
                />
                <input
                  className="admin-input"
                  placeholder="Status"
                  value={phase.status || ''}
                  onChange={(e) =>
                    onChangeTrajectory(
                      trajectoryPhases.map((p, i) => (i === idx ? { ...p, status: e.target.value } : p))
                    )
                  }
                />
                <input
                  className="admin-input"
                  placeholder="Title"
                  value={phase.title || ''}
                  onChange={(e) =>
                    onChangeTrajectory(
                      trajectoryPhases.map((p, i) => (i === idx ? { ...p, title: e.target.value } : p))
                    )
                  }
                />
                <input
                  className="admin-input"
                  placeholder="Location"
                  value={phase.location || ''}
                  onChange={(e) =>
                    onChangeTrajectory(
                      trajectoryPhases.map((p, i) => (i === idx ? { ...p, location: e.target.value } : p))
                    )
                  }
                />
                <textarea
                  className="admin-textarea admin-field full"
                  style={{ minHeight: '68px' }}
                  value={phase.desc || ''}
                  onChange={(e) =>
                    onChangeTrajectory(
                      trajectoryPhases.map((p, i) => (i === idx ? { ...p, desc: e.target.value } : p))
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
