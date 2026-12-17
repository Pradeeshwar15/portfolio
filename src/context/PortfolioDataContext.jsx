import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import defaultContent from '../data/portfolioContent.json';

export const DRAFT_STORAGE_KEY = 'ps_portfolio_draft_v1';

const PortfolioDataContext = createContext(null);

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

/**
 * Merges a stored draft safely on top of bundled JSON defaults so missing keys
 * from older drafts never crash components.
 */
function mergeWithDefaults(draft) {
  if (!draft || typeof draft !== 'object') {
    return cloneJson(defaultContent);
  }
  return {
    ...cloneJson(defaultContent),
    ...draft,
    profile: { ...defaultContent.profile, ...(draft.profile || {}) },
    hero: { ...defaultContent.hero, ...(draft.hero || {}) },
    about: { ...defaultContent.about, ...(draft.about || {}) },
    contact: { ...defaultContent.contact, ...(draft.contact || {}) },
    skillsQuote: { ...defaultContent.skillsQuote, ...(draft.skillsQuote || {}) },
    servicesMeta: { ...defaultContent.servicesMeta, ...(draft.servicesMeta || {}) },
  };
}

function readStoredDraft() {
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function PortfolioDataProvider({ children }) {
  const [draft, setDraft] = useState(() => readStoredDraft());

  const data = useMemo(() => mergeWithDefaults(draft), [draft]);
  const hasDraft = Boolean(draft);

  const saveDraft = useCallback((updater) => {
    setDraft((prev) => {
      const base = mergeWithDefaults(prev);
      const next = typeof updater === 'function' ? updater(base) : updater;
      const normalized = mergeWithDefaults(next);
      try {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(normalized));
      } catch {
        // Ignore storage quota issues gracefully while keeping in-memory state.
      }
      return normalized;
    });
  }, []);

  const discardDraft = useCallback(() => {
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
    setDraft(null);
  }, []);

  const exportJson = useCallback(() => {
    const serialized = `${JSON.stringify(data, null, 2)}\n`;
    const blob = new Blob([serialized], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolioContent.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }, [data]);

  const value = useMemo(
    () => ({
      data,
      baseline: defaultContent,
      hasDraft,
      saveDraft,
      discardDraft,
      exportJson,
    }),
    [data, hasDraft, saveDraft, discardDraft, exportJson]
  );

  return <PortfolioDataContext.Provider value={value}>{children}</PortfolioDataContext.Provider>;
}

export function usePortfolioData() {
  const ctx = useContext(PortfolioDataContext);
  if (!ctx) {
    return {
      data: defaultContent,
      baseline: defaultContent,
      hasDraft: false,
      saveDraft: () => {},
      discardDraft: () => {},
      exportJson: () => {},
    };
  }
  return ctx;
}
