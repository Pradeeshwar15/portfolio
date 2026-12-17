export const GITHUB_CFG_KEY = 'ps_github_publish_cfg_v1';

export const DEFAULT_GITHUB_CONFIG = {
  owner: 'Pradeeshwar15',
  repo: 'portfolio',
  branch: 'main',
  filePath: 'src/data/portfolioContent.json',
  token: '',
};

export function loadGitHubConfig() {
  try {
    const raw = window.localStorage.getItem(GITHUB_CFG_KEY);
    if (!raw) return { ...DEFAULT_GITHUB_CONFIG };
    return { ...DEFAULT_GITHUB_CONFIG, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_GITHUB_CONFIG };
  }
}

export function saveGitHubConfig(cfg) {
  try {
    window.localStorage.setItem(GITHUB_CFG_KEY, JSON.stringify(cfg));
  } catch {
    // Ignore storage failures cleanly.
  }
}

function utf8ToBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function buildContentsUrl({ owner, repo, filePath, branch }) {
  const cleanPath = String(filePath || '')
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${cleanPath}?ref=${encodeURIComponent(branch)}`;
}

async function parseGitHubError(res, fallback) {
  try {
    const payload = await res.json();
    if (res.status === 401) return 'Unauthorized (401): Check your GitHub Personal Access Token.';
    if (res.status === 403) return 'Forbidden (403): Ensure the token has Contents Read & Write permission.';
    if (res.status === 404) return `Not Found (404): Verify owner, repo, branch, and file path (${payload.message || 'missing'}).`;
    if (res.status === 409) return 'Conflict (409): File changed upstream. Retry publishing to fetch the latest SHA.';
    return payload.message || fallback;
  } catch {
    return fallback;
  }
}

export async function testGitHubConnection(cfg) {
  if (!cfg.token?.trim()) {
    throw new Error('Enter a GitHub Personal Access Token first.');
  }
  const url = buildContentsUrl(cfg);
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${cfg.token.trim()}`,
      Accept: 'application/vnd.github+json',
    },
  });
  if (!res.ok) {
    throw new Error(await parseGitHubError(res, `GitHub API returned HTTP ${res.status}`));
  }
  const meta = await res.json();
  return {
    sha: meta.sha,
    path: meta.path,
  };
}

export async function publishPortfolioContent({ cfg, contentObj, commitMessage }) {
  const current = await testGitHubConnection(cfg);
  const cleanPath = String(cfg.filePath || '')
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  const putUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${cleanPath}`;

  const jsonBody = `${JSON.stringify(contentObj, null, 2)}\n`;
  const res = await fetch(putUrl, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${cfg.token.trim()}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: commitMessage || `chore(content): update portfolio records via admin panel`,
      content: utf8ToBase64(jsonBody),
      sha: current.sha,
      branch: cfg.branch || 'main',
    }),
  });

  if (!res.ok) {
    throw new Error(await parseGitHubError(res, `Publish failed with HTTP ${res.status}`));
  }

  const result = await res.json();
  return {
    commitSha: result.commit?.sha?.slice(0, 7) || 'committed',
    commitUrl: result.commit?.html_url || '',
  };
}
