import { type CollectionEntry, getCollection } from "astro:content";
import sdkManifest from "../../sdks.json";

export type Sdk = {
  id: string;
  name: string;
  repo: string;
  ref: string;
};
export const sdks: Sdk[] = sdkManifest;

/** Diátaxis types rendered as unified pages, in sidebar order */
export const DOC_TYPES = ['tutorials', 'how-to', 'explanation'] as const;
export type DocType = typeof DOC_TYPES[number];
export const DOC_TYPE_LABELS: Record<DocType, string> = {
  'tutorials': 'Tutorials',
  'how-to': 'How-to guides',
  'explanation': 'Explanation',
};
/** Types whose unified pages show SDK code in language tabs */
export const TABBED_DOC_TYPES: DocType[] = ['tutorials', 'how-to'];

type DocsEntry = CollectionEntry<'docs'> | CollectionEntry<'guides'>;

const byOrderThenTitle = (a: DocsEntry, b: DocsEntry) =>
  (a.data.order ?? Number.MAX_SAFE_INTEGER) - (b.data.order ?? Number.MAX_SAFE_INTEGER)
  || a.data.title.localeCompare(b.data.title);

export const getGuides = async () =>
  (await getCollection('guides')).sort(byOrderThenTitle);

export const getSdkDocs = async () =>
  (await getCollection('docs')).sort(byOrderThenTitle);

/** The SDK landing page (`docs/index.md`); the glob loader drops `/index`, so its id is the SDK id */
export const isSdkLanding = (entry: CollectionEntry<'docs'>, sdkId?: string) =>
  sdkId ? entry.id === sdkId : !entry.id.includes('/');

/** The SDK landing page and reference pages, which get their own routes */
export const isSdkPage = (entry: CollectionEntry<'docs'>) =>
  isSdkLanding(entry) || entry.id.split('/')[1] === 'reference';

export const getFragment = async (sdkId: string, type: string, slug: string) =>
  (await getCollection('docs')).find(entry => entry.id === `${sdkId}/${type}/${slug}`);

/**
 * Splits a fragment's rendered HTML into its `## <step>` sections, keyed by heading id
 */
export const splitSteps = (html: string): Record<string, string> => {
  const steps: Record<string, string> = {};
  const parts = html.split(/<h2 id="([^"]+)"[^>]*>.*?<\/h2>/s);
  for (let i = 1; i < parts.length; i += 2) {
    steps[parts[i]] = parts[i + 1].trim();
  }
  return steps;
};

export const contributeUrl = (sdk: Sdk) => `https://github.com/${sdk.repo}/tree/main/docs`;
