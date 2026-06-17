import { NextResponse } from 'next/server';
import { getGitHubUser, getGitHubRepos, getContributionData, getLanguageStats } from '@/lib/github';

export async function GET() {
  try {
    const [user, repos, contributions] = await Promise.all([
      getGitHubUser(),
      getGitHubRepos(),
      getContributionData(),
    ]);

    const languages = await getLanguageStats(repos);

    // Calculate total contributions from last year
    const totalContributions = contributions.reduce((acc, week) =>
      acc + week.contributionDays.reduce((a, d) => a + d.contributionCount, 0), 0
    );

    // Streak calculation
    const allDays = contributions
      .flatMap(w => w.contributionDays)
      .filter(day => new Date(day.date) <= new Date())
      .reverse();
    let currentStreak = 0;
    for (const day of allDays) {
      if (day.contributionCount > 0) currentStreak++;
      else break;
    }

    return NextResponse.json({
      user,
      repos,
      contributions,
      languages,
      totalContributions,
      currentStreak,
    });
  } catch (error) {
    console.error('GitHub API route error:', error);
    return NextResponse.json({ error: 'Failed to fetch GitHub data' }, { status: 500 });
  }
}
