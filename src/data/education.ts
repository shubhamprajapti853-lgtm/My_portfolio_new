import type { EducationItem } from '@/types/portfolio';

/**
 * EDUCATION DATA
 * ---------------------------------------------------------------------------
 * Verified entry from Shubham_Prajapati_Resume.pdf plus an editable template
 * for prior academic credentials (e.g., Senior Secondary / Class XII).
 */
export const educationList: EducationItem[] = [
  {
    id: 'galgotias-btech-cse',
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'Galgotias University',
    location: 'Greater Noida, Uttar Pradesh',
    period: 'Currently pursuing – 1st Year',
    status: 'Pursuing',
    highlights: [
      'Building core foundations in Computer Science, Programming, and Software Engineering.',
      'Exploring AI / Machine Learning, Web Development, Cloud, and Cybersecurity tracks.',
    ],
    isPlaceholder: false,
  },
  {
    id: 'prior-schooling-placeholder',
    degree: '[Placeholder: Senior Secondary (Class XII) / High School]',
    institution: '[Add School / Board Name]',
    location: '[Add City, State]',
    period: '[Add Year of Completion]',
    status: 'Editable Template',
    highlights: [
      'Replace this entry in src/data/education.ts with your Class XII / X board, percentage, or academic focus if you wish to display it.',
    ],
    isPlaceholder: true,
  },
];
