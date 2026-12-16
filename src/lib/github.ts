/**
 * Repository data fetched from the GitHub API at build time.
 * Set GITHUB_TOKEN (done automatically in GitHub Actions) to avoid the
 * 60 requests/hour unauthenticated limit. On any failure the caller's
 * fallback value is used, so a build never fails because of the API.
 */
const cache = new Map<string, Promise<unknown>>();

/** "https://github.com/owner/repo" -> "owner/repo" */
export function repoFromUrl(url: string): string | undefined {
  const m = url.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/);
  return m?.[1];
}

function getJson(path: string): Promise<unknown> {
  let p = cache.get(path);
  if (!p) {
    p = (async () => {
      const token = process.env.GITHUB_TOKEN;
      try {
        const res = await fetch(`https://api.github.com/${path}`, {
          headers: {
            Accept: "application/vnd.github+json",
            "User-Agent": "skoruba.com-build",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
          signal: AbortSignal.timeout(10_000),
        });
        if (!res.ok) {
          console.warn(`[github] ${path}: HTTP ${res.status}, using fallback values`);
          return undefined;
        }
        return await res.json();
      } catch (e) {
        console.warn(`[github] ${path}: ${(e as Error).message}, using fallback values`);
        return undefined;
      }
    })();
    cache.set(path, p);
  }
  return p;
}

export interface RepoInfo {
  stars: number;
  forks: number;
}

export async function fetchRepo(repo: string): Promise<RepoInfo | undefined> {
  const data = (await getJson(`repos/${repo}`)) as
    | { stargazers_count?: number; forks_count?: number }
    | undefined;
  if (typeof data?.stargazers_count !== "number" || typeof data.forks_count !== "number") {
    return undefined;
  }
  return { stars: data.stargazers_count, forks: data.forks_count };
}

export async function fetchStars(repo: string): Promise<number | undefined> {
  return (await fetchRepo(repo))?.stars;
}

export interface Release {
  /** Version without a leading "v", e.g. "3.3.2". */
  version: string;
  /** ISO date of publication. */
  date: string;
}

export async function fetchLatestRelease(repo: string): Promise<Release | undefined> {
  const data = (await getJson(`repos/${repo}/releases/latest`)) as
    | { tag_name?: string; published_at?: string }
    | undefined;
  // Tags look like "release/3.3.1" or "v3.3.1".
  const version = data?.tag_name?.match(/\d+(\.\d+)+.*$/)?.[0];
  if (!version || !data?.published_at) return undefined;
  return { version, date: data.published_at };
}
