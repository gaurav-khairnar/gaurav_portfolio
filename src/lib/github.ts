import { GITHUB_USERNAME } from '@/data/portfolio';

export interface GitHubStats {
  login: string;
  name: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string;
  location: string;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  fork: boolean;
  archived: boolean;
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

const GITHUB_TOKEN = process.env.GITHUB_TOKEN?.trim();

const headers: HeadersInit = {
  Accept: 'application/vnd.github.v3+json',
  ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
};

export async function getGitHubUser(): Promise<GitHubStats | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('Failed to fetch GitHub user:', err);
    return null;
  }
}

export async function getGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100&type=owner`,
      { headers, next: { revalidate: 3600 } }
    );
    if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
    const repos: GitHubRepo[] = await res.json();
    return repos.filter(r => !r.fork && !r.archived).slice(0, 12);
  } catch (err) {
    console.error('Failed to fetch GitHub repos:', err);
    return [];
  }
}

export async function getContributionData(): Promise<ContributionWeek[]> {
  if (!GITHUB_TOKEN) {
    return generateSimulatedContributions();
  }

  const query = `
    query Contributions($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
                color
              }
            }
          }
        }
      }
    }
  `;

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GraphQL error: ${res.status}`);
    const data = await res.json();
    if (data.errors?.length) {
      throw new Error(data.errors.map((error: { message: string }) => error.message).join('; '));
    }
    return data?.data?.user?.contributionsCollection?.contributionCalendar?.weeks ?? [];
  } catch (err) {
    console.error('Failed to fetch contributions:', err);
    return generateSimulatedContributions();
  }
}

function generateSimulatedContributions(): ContributionWeek[] {
  const weeks: ContributionWeek[] = [];
  const now = new Date();
  for (let w = 51; w >= 0; w--) {
    const days: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(now);
      date.setDate(date.getDate() - (w * 7 + (6 - d)));
      const count = Math.random() < 0.6 ? Math.floor(Math.random() * 12) : 0;
      const color = count === 0 ? '#1a2332' : count < 3 ? '#0d4a3a' : count < 6 ? '#007d5e' : count < 10 ? '#00a876' : '#00D1FF';
      days.push({ date: date.toISOString().split('T')[0], contributionCount: count, color });
    }
    weeks.push({ contributionDays: days });
  }
  return weeks;
}

export async function getLanguageStats(repos: GitHubRepo[]): Promise<Record<string, number>> {
  const langMap: Record<string, number> = {};
  repos.forEach(repo => {
    if (repo.language) {
      langMap[repo.language] = (langMap[repo.language] || 0) + 1;
    }
  });
  return langMap;
}
