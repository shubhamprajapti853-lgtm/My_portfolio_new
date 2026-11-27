import type { ExperienceItem } from '@/types/portfolio';

/**
 * EXPERIENCE & INTERNSHIPS DATA
 * ---------------------------------------------------------------------------
 * Entry #1 reflects your verified current status from Shubham_Prajapati_Resume.pdf.
 * Entries #2 and #3 are clearly marked editable internship templates where you can
 * fill in real organizations, roles, responsibilities, dates, achievements, and
 * certificate links as you add your internships.
 */
export const experienceList: ExperienceItem[] = [
  {
    id: 'current-status-fresher',
    company: 'Galgotias University • B.Tech CSE (1st Year)',
    position: 'Aspiring Software & AI Engineer (Fresher)',
    employmentType: 'Current Status',
    startDate: 'Present',
    endDate: 'Ongoing',
    location: 'Greater Noida, Uttar Pradesh',
    logoInitials: 'SP',
    summary:
      'Currently pursuing 1st Year B.Tech in Computer Science & Engineering and actively seeking internships and hands-on opportunities to gain practical experience and develop professional engineering skills.',
    responsibilities: [
      'Developing strong foundations in Computer Science, Programming, and Web Development.',
      'Building self-driven portfolio & learning projects across Python, React, and AI concepts.',
      'Practicing consistency, teamwork, and rapid technical learning.',
    ],
    skillsLearned: [
      'Problem Solving',
      'Programming Foundations',
      'Web Development',
      'Time Management',
      'Quick Learning',
    ],
    achievements: [
      'Actively preparing for software engineering and AI/ML internship opportunities.',
    ],
    isPlaceholder: false,
  },
  {
    id: 'internship-template-1',
    company: '[Placeholder: Organization / Company Name #1]',
    position: '[Placeholder: Software / AI Intern Role]',
    employmentType: 'Internship',
    startDate: '[Start Month Year]',
    endDate: '[End Month Year]',
    location: '[Remote / City]',
    logoInitials: '01',
    summary:
      'Editable internship slot. Update this entry in src/data/experience.ts with your organization name, role, dates, responsibilities, and verified certificate link.',
    responsibilities: [
      '[Add key technical responsibility #1 — e.g., modules built, APIs integrated, or models evaluated]',
      '[Add key technical responsibility #2 — e.g., testing, debugging, or team collaboration]',
    ],
    skillsLearned: ['Python', 'Git', 'REST APIs'],
    achievements: [
      '[Add measurable or concrete outcome without fabricating metrics]',
    ],
    certificateUrl: '',
    isPlaceholder: true,
  },
  {
    id: 'internship-template-2',
    company: '[Placeholder: Organization / Company Name #2]',
    position: '[Placeholder: Technical / Development Intern]',
    employmentType: 'Internship',
    startDate: '[Start Month Year]',
    endDate: '[End Month Year]',
    location: '[Remote / City]',
    logoInitials: '02',
    summary:
      'Additional editable internship slot. Duplicate or remove objects in src/data/experience.ts anytime to match your real experience history.',
    responsibilities: [
      '[Add responsibility #1]',
      '[Add responsibility #2]',
    ],
    skillsLearned: ['React', 'TypeScript', 'Cloud Basics'],
    achievements: [
      '[Add project deliverable or mentor recognition]',
    ],
    certificateUrl: '',
    isPlaceholder: true,
  },
];
