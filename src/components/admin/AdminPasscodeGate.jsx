import { useEffect, useState } from 'react';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';

const SESSION_KEY = 'ps_admin_session_v1';
const DEFAULT_PASS_HASH = 'dc7021f613b44e550980f34ceb26badf5cb84b3ecae7fb2bc2b0a6f6e54e38d2';

async function sha256Hex(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function AdminPasscodeGate({ onExitAdmin, children }) {
  const [unlocked, setUnlocked] = useState(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Studio Access';

    let robotsMeta = document.querySelector('meta[name="robots"]');
    const createdMeta = !robotsMeta;
    const prevRobots = robotsMeta?.getAttribute('content') || '';

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (createdMeta && robotsMeta.parentNode) {
        robotsMeta.parentNode.removeChild(robotsMeta);
      } else if (robotsMeta) {
        robotsMeta.setAttribute('content', prevRobots);
      }
    };
  }, []);

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError('Enter your admin passcode.');
      return;
    }
    setChecking(true);
    setError('');
    try {
      const expectedHash = (import.meta.env.VITE_ADMIN_PASS_HASH || DEFAULT_PASS_HASH).trim().toLowerCase();
      const enteredHash = await sha256Hex(passcode.trim());
      if (enteredHash === expectedHash) {
        try {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        } catch {
          // Ignore session storage quota errors cleanly.
        }
        setUnlocked(true);
        setPasscode('');
      } else {
        setError('Invalid passcode. Please check your credentials.');
      }
    } catch {
      setError('Web Crypto API unavailable in this browser context.');
    } finally {
      setChecking(false);
    }
  };

  const handleLock = () => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors cleanly.
    }
    setUnlocked(false);
  };

  if (unlocked) {
    return typeof children === 'function' ? children({ onLock: handleLock }) : children;
  }

  return (
    <div className="admin-gate-shell">
      <div className="admin-gate-card glass-panel">
        <div className="admin-gate-icon">
          <Lock size={24} />
        </div>
        <span className="admin-gate-badge font-mono">PRIVATE STUDIO</span>
        <h1 className="admin-gate-title">Portfolio Content Manager</h1>
        <p className="admin-gate-sub">
          Enter your admin passcode to edit projects, About summary, services, and portfolio credentials.
        </p>

        <form onSubmit={handleUnlock} className="admin-gate-form">
          <label className="admin-field">
            <span className="admin-label font-mono">
              <KeyRound size={13} /> Passcode
            </span>
            <input
              type="password"
              autoFocus
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode..."
              className="admin-input"
              aria-label="Admin passcode"
            />
          </label>

          {error && (
            <p className="admin-error-msg font-mono" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="btn btn-primary admin-unlock-btn" disabled={checking}>
            <ShieldCheck size={16} />
            <span>{checking ? 'Verifying...' : 'Unlock Studio'}</span>
          </button>
        </form>

        <button type="button" onClick={onExitAdmin} className="admin-back-link font-mono">
          <ArrowLeft size={14} />
          <span>Return to Portfolio</span>
        </button>
      </div>
    </div>
  );
}
