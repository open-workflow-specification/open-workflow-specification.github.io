// Fetches each SDK's docs/ folder at the ref pinned in sdks.json into src/content/docs/<sdk>/.
// Set SDK_DOCS_PATH to use a local docs/ folder instead, or SDK_DOCS_REPO and/or SDK_DOCS_REF
// (e.g. a fork and a work branch) to fetch from another GitHub location.
// SDK_DOCS_ID picks the SDK these overrides apply to (default "java").
import { execFileSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'src/content/docs');
const sdks = JSON.parse(await readFile(path.join(root, 'sdks.json'), 'utf-8'));

const exists = async (target) => {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
};

/**
 * Downloads the repository tarball at the given ref and extracts its docs/ folder into target.
 * @returns {Promise<boolean>} false when the ref has no docs/ folder
 */
const fetchFromGitHub = async ({ repo, ref }, target) => {
  // encodeURI keeps the slashes of branch names such as feat/docs
  const url = `https://codeload.github.com/${repo}/tar.gz/${encodeURI(ref)}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download ${url}: HTTP ${response.status}`);
  }
  const workDir = await mkdtemp(path.join(tmpdir(), 'sdk-docs-'));
  try {
    const archive = path.join(workDir, 'archive.tar.gz');
    await writeFile(archive, Buffer.from(await response.arrayBuffer()));
    // The tarball has a single top-level folder (<repo>-<ref>/); keep only its docs/ folder.
    const docsEntry = execFileSync('tar', ['-tzf', archive], { encoding: 'utf-8', maxBuffer: 64 * 1024 * 1024 })
      .split('\n')
      .find((entry) => /^[^/]+\/docs\/$/.test(entry));
    if (!docsEntry) {
      return false;
    }
    await mkdir(target, { recursive: true });
    execFileSync('tar', ['-xzf', archive, '-C', target, '--strip-components=2', docsEntry]);
    return true;
  } finally {
    await rm(workDir, { recursive: true, force: true });
  }
};

/**
 * Maps a docs/-relative Markdown path to its site route.
 * index.md is the SDK landing page, reference pages are per SDK, and tutorial/how-to
 * fragments resolve to the unified page they belong to.
 */
const toRoute = (sdkId, docPath) => {
  const [type, ...rest] = docPath.replace(/\.md$/, '').split('/');
  if (type === 'index' && rest.length === 0) {
    return `/docs/${sdkId}/`;
  }
  if (type === 'reference') {
    return `/docs/${sdkId}/reference/${rest.join('/')}/`;
  }
  if (type === 'tutorials' || type === 'how-to') {
    return `/docs/${type}/${rest.join('/')}/`;
  }
  return null;
};

/**
 * Rewrites relative links to .md files into site routes so they work on GitHub and on the site.
 */
const rewriteLinks = (sdkId, docsDir, file, content) =>
  content.replace(/\]\((?!\w+:|\/|#)([^)\s]+?\.md)(#[^)\s]*)?\)/g, (match, href, hash = '') => {
    const docPath = path.relative(docsDir, path.resolve(path.dirname(file), href)).split(path.sep).join('/');
    const route = toRoute(sdkId, docPath);
    return route ? `](${route}${hash})` : match;
  });

const listMarkdown = async (dir) => {
  const entries = await readdir(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => path.join(entry.parentPath, entry.name));
};

const processDocs = async (sdkId, docsDir) => {
  for (const file of await listMarkdown(docsDir)) {
    const content = await readFile(file, 'utf-8');
    const rewritten = rewriteLinks(sdkId, docsDir, file, content);
    if (rewritten !== content) {
      await writeFile(file, rewritten);
    }
  }
};

await rm(contentDir, { recursive: true, force: true });
await mkdir(contentDir, { recursive: true });

const overrideId = process.env.SDK_DOCS_ID ?? 'java';
const localPath = process.env.SDK_DOCS_PATH;
if (localPath) {
  const sdkId = overrideId;
  const source = path.resolve(localPath);
  if (!(await exists(source))) {
    throw new Error(`SDK_DOCS_PATH does not exist: ${source}`);
  }
  const target = path.join(contentDir, sdkId);
  await cp(source, target, { recursive: true });
  await processDocs(sdkId, target);
  console.log(`[fetch-sdk-docs] ${sdkId}: copied from ${source}`);
} else {
  const { SDK_DOCS_REPO: repoOverride, SDK_DOCS_REF: refOverride } = process.env;
  if ((repoOverride || refOverride) && !sdks.some((sdk) => sdk.id === overrideId)) {
    throw new Error(`SDK_DOCS_ID "${overrideId}" is not listed in sdks.json`);
  }
  for (const manifestSdk of sdks) {
    const sdk = manifestSdk.id === overrideId
      ? { ...manifestSdk, repo: repoOverride || manifestSdk.repo, ref: refOverride || manifestSdk.ref }
      : manifestSdk;
    const target = path.join(contentDir, sdk.id);
    if (await fetchFromGitHub(sdk, target)) {
      await processDocs(sdk.id, target);
      console.log(`[fetch-sdk-docs] ${sdk.id}: fetched ${sdk.repo}@${sdk.ref}`);
    } else {
      console.warn(`[fetch-sdk-docs] ${sdk.id}: no docs/ folder in ${sdk.repo}@${sdk.ref}, skipping`);
    }
  }
}
