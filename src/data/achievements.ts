import type { AchievementItem } from '@/types/portfolio';

/**
 * ACHIEVEMENTS & TECHNICAL MILESTONES
 * ---------------------------------------------------------------------------
 * Includes verified strengths from your resume plus clearly marked editable
 * milestone slots for hackathons, coding competitions, and open-source work.
 */
export const achievementsList: AchievementItem[] = [
  {
    id: 'resume-strength-learner',
    title: 'Rapid Technical Adaptation & Consistent Execution',
    category: 'Strength',
    date: 'Ongoing',
    description:
      'Highlighted on resume: quick learner with good typing speed, strong consistency, and a positive attitude toward teamwork and emerging technologies.',
    isPlaceholder: false,
  },
  {
    id: 'milestone-template-hackathon',
    title: '[Placeholder: Hackathon / Coding Challenge Milestone]',
    category: 'Hackathon',
    date: '[Add Date]',
    description:
      'Replace with your real hackathon participation, project demo, or campus technical event recognition in src/data/achievements.ts.',
    isPlaceholder: true,
  },
  {
    id: 'milestone-template-oss',
    title: '[Placeholder: Open Source / Technical Community Milestone]',
    category: 'Community',
    date: '[Add Date]',
    description:
      'Replace with real open-source contributions, technical talks, or club leadership milestones.',
    isPlaceholder: true,
  },
];
