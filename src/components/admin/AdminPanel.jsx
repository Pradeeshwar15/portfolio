import { useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  CloudUpload,
  Download,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Lock,
  RotateCcw,
  Settings2,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioDataContext';
import ProjectsEditor from './ProjectsEditor';
import { AboutHighlightsEditor, HeroIdentityEditor } from './ProfileAboutEditor';
import { EducationSkillsEditor, ServicesEditor } from './ServicesEduSkillsEditor';
import {
  loadGitHubConfig,
  publishPortfolioContent,
  saveGitHubConfig,
  testGitHubConnection,
} from './githubPublisher';

const TABS = [
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'about', label: 'About Summary', icon: Sparkles },
  { id: 'hero', label: 'Hero & Identity', icon: UserCheck },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'education', label: 'Education & Skills', icon: GraduationCap },
  { id: 'publish', label: 'Publish Settings', icon: Settings2 },
];

export default function AdminPanel({ onExitAdmin, onLock }) {
  const { data, hasDraft, saveDraft, discardDraft, exportJson } = usePortfolioData();
  const [activeTab, setActiveTab] = useState('projects');
  const [ghConfig, setGhConfig] = useState(() => loadGitHubConfig());
  const [showToken, setShowToken] = useState(false);
  const [commitMessage, setCommitMessage] = useState('chore(content): update portfolio records via admin studio');
  const [publishBusy, setPublishBusy] = useState(false);
  const [publishStatus, setPublishStatus] = useState(null);

  const updateSection = (key, value) => {
    saveDraft((prev) => ({
      ...prev,
      [key]: typeof value === 'function' ? value(prev[key]) : value,
    }));
  };

  const mergeSection = (key, patch) => {
    saveDraft((prev) => ({
      ...prev,
      [key]: { ...(prev[key] || {}), ...patch },
    }));
  };

  const handleConfigChange = (patch) => {
    const next = { ...ghConfig, ...patch };
    setGhConfig(next);
    saveGitHubConfig(next);
  };

  const handleTestConnection = async () => {
    setPublishBusy(true);
    setPublishStatus(null);
    try {
      const info = await testGitHubConnection(ghConfig);
      setPublishStatus({
        type: 'success',
        text: `Connected cleanly to ${ghConfig.owner}/${ghConfig.repo} (${info.path} @ ${info.sha.slice(0, 7)}).`,
      });
    } catch (err) {
      setPublishStatus({ type: 'error', text: err.message || 'Connection test failed.' });
    } finally {
      setPublishBusy(false);
    }
  };

  const handlePublish = async () => {
    if (!ghConfig.token?.trim()) {
      setActiveTab('publish');
      setPublishStatus({
        type: 'error',
        text: 'Add your GitHub Fine-Grained Token in Publish Settings to push changes live, or use Export JSON.',
      });
      return;
    }

    setPublishBusy(true);
    setPublishStatus(null);
    try {
      const res = await publishPortfolioContent({
        cfg: ghConfig,
        contentObj: data,
        commitMessage,
      });
      setPublishStatus({
        type: 'success',
        text: `Committed (${res.commitSha}) to ${ghConfig.owner}/${ghConfig.repo}:${ghConfig.branch}. Vercel will rebuild and publish globally within ~20 seconds.`,
        url: res.commitUrl,
      });
    } catch (err) {
      setPublishStatus({ type: 'error', text: err.message || 'Publish failed.' });
    } finally {
      setPublishBusy(false);
    }
  };

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-brand">
          <h1>Portfolio Studio</h1>
          <span className={`admin-status-pill font-mono ${hasDraft ? 'is-draft' : 'is-synced'}`}>
            {hasDraft ? 'Draft Changes (Local Preview)' : 'Synced with Bundle'}
          </span>
        </div>

        <div className="admin-topbar-actions">
          <button type="button" className="admin-action-btn" onClick={onExitAdmin}>
            <ExternalLink size={14} />
            <span>Preview Portfolio</span>
          </button>

          <button type="button" className="admin-action-btn" onClick={exportJson}>
            <Download size={14} />
            <span>Export JSON</span>
          </button>

          {hasDraft && (
            <button type="button" className="admin-action-btn danger" onClick={discardDraft}>
              <RotateCcw size={14} />
              <span>Discard Draft</span>
            </button>
          )}

          <button
            type="button"
            className="admin-action-btn primary"
            onClick={handlePublish}
            disabled={publishBusy}
          >
            <CloudUpload size={14} />
            <span>{publishBusy ? 'Publishing...' : 'Publish Live'}</span>
          </button>

          <button type="button" className="admin-action-btn" onClick={onLock} title="Lock Admin Panel">
            <Lock size={14} />
            <span>Lock</span>
          </button>
        </div>
      </header>

      {publishStatus && (
        <div
          className={publishStatus.type === 'success' ? 'admin-notice success' : 'admin-error-msg'}
          style={{ marginBottom: '1rem' }}
          role="status"
        >
          <span>{publishStatus.text}</span>
          {publishStatus.url && (
            <>
              {' '}
              <a
                href={publishStatus.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#00f3ff', textDecoration: 'underline' }}
              >
                View Commit
              </a>
            </>
          )}
        </div>
      )}

      <nav className="admin-tabs-bar" aria-label="Admin sections">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              className={`admin-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {activeTab === 'projects' && (
        <ProjectsEditor projects={data.projects || []} onChange={(next) => updateSection('projects', next)} />
      )}

      {activeTab === 'about' && (
        <AboutHighlightsEditor
          about={data.about || {}}
          impactMetrics={data.impactMetrics || []}
          pillarTabs={data.pillarTabs || []}
          trajectoryPhases={data.trajectoryPhases || []}
          onChangeAbout={(patch) => mergeSection('about', patch)}
          onChangeMetrics={(next) => updateSection('impactMetrics', next)}
          onChangePillars={(next) => updateSection('pillarTabs', next)}
          onChangeTrajectory={(next) => updateSection('trajectoryPhases', next)}
        />
      )}

      {activeTab === 'hero' && (
        <HeroIdentityEditor
          profile={data.profile || {}}
          hero={data.hero || {}}
          contact={data.contact || {}}
          onChangeProfile={(patch) => mergeSection('profile', patch)}
          onChangeHero={(patch) => mergeSection('hero', patch)}
          onChangeContact={(patch) => mergeSection('contact', patch)}
        />
      )}

      {activeTab === 'services' && (
        <ServicesEditor
          services={data.services || []}
          servicesMeta={data.servicesMeta || {}}
          onChangeServices={(next) => updateSection('services', next)}
          onChangeMeta={(patch) => mergeSection('servicesMeta', patch)}
        />
      )}

      {activeTab === 'education' && (
        <EducationSkillsEditor
          educationItems={data.educationItems || []}
          recognitions={data.recognitions || []}
          ecosystemClusters={data.ecosystemClusters || []}
          skillsQuote={data.skillsQuote || {}}
          onChangeEducation={(next) => updateSection('educationItems', next)}
          onChangeRecognitions={(next) => updateSection('recognitions', next)}
          onChangeClusters={(next) => updateSection('ecosystemClusters', next)}
          onChangeQuote={(patch) => mergeSection('skillsQuote', patch)}
        />
      )}

      {activeTab === 'publish' && (
        <div className="admin-panel-card glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="admin-panel-header" style={{ marginBottom: 0 }}>
            <div>
              <h2>Live Publishing Settings (GitHub + Vercel)</h2>
              <p>
                Commit edits directly to <code>src/data/portfolioContent.json</code> so Vercel automatically publishes
                updates globally.
              </p>
            </div>
          </div>

          <div className="admin-notice">
            Create a GitHub Fine-Grained Personal Access Token scoped strictly to <strong>{ghConfig.owner}/{ghConfig.repo}</strong>{' '}
            with <strong>Contents: Read &amp; Write</strong>. Your token stays in your browser&apos;s local storage only and
            is never written into the codebase.
          </div>

          <div className="admin-form-grid">
            <label className="admin-field">
              <span className="admin-label font-mono">GitHub Owner</span>
              <input
                className="admin-input"
                value={ghConfig.owner}
                onChange={(e) => handleConfigChange({ owner: e.target.value })}
              />
            </label>

            <label className="admin-field">
              <span className="admin-label font-mono">Repository Name</span>
              <input
                className="admin-input"
                value={ghConfig.repo}
                onChange={(e) => handleConfigChange({ repo: e.target.value })}
              />
            </label>

            <label className="admin-field">
              <span className="admin-label font-mono">Branch</span>
              <input
                className="admin-input"
                value={ghConfig.branch}
                onChange={(e) => handleConfigChange({ branch: e.target.value })}
              />
            </label>

            <label className="admin-field">
              <span className="admin-label font-mono">Target Content File Path</span>
              <input
                className="admin-input"
                value={ghConfig.filePath}
                onChange={(e) => handleConfigChange({ filePath: e.target.value })}
              />
            </label>

            <label className="admin-field full">
              <span className="admin-label font-mono">GitHub Personal Access Token (Browser Local Only)</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type={showToken ? 'text' : 'password'}
                  className="admin-input"
                  placeholder="github_pat_..."
                  value={ghConfig.token}
                  onChange={(e) => handleConfigChange({ token: e.target.value })}
                />
                <button type="button" className="admin-action-btn" onClick={() => setShowToken((s) => !s)}>
                  {showToken ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>

            <label className="admin-field full">
              <span className="admin-label font-mono">Commit Message</span>
              <input
                className="admin-input"
                value={commitMessage}
                onChange={(e) => setCommitMessage(e.target.value)}
              />
            </label>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <button type="button" className="admin-action-btn" onClick={handleTestConnection} disabled={publishBusy}>
              <CheckCircle2 size={15} />
              <span>Test GitHub Connection</span>
            </button>

            <button type="button" className="admin-action-btn primary" onClick={handlePublish} disabled={publishBusy}>
              <CloudUpload size={15} />
              <span>{publishBusy ? 'Publishing...' : 'Publish Live to GitHub & Vercel'}</span>
            </button>

            <button type="button" className="admin-action-btn" onClick={exportJson}>
              <Download size={15} />
              <span>Download portfolioContent.json</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
