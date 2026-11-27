import type { SkillCategory } from '@/types/portfolio';

/**
 * SKILLS & TECHNOLOGIES
 * ---------------------------------------------------------------------------
 * IMPORTANT: Skills in the technical tracks below are editable suggested roadmap
 * items from your master prompt (not verified proficiency claims). Add, update,
 * or remove technologies freely in this file.
 *
 * Notice we avoid fake percentage bars and instead use honest focus tags:
 * - 'Core Foundation'
 * - 'Active Focus'
 * - 'Exploring & Building'
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for problem-solving, backend logic, and data querying.',
    accent: 'lime',
    iconName: 'Code2',
    items: [
      { name: 'Python', tag: 'Active Focus', isSuggested: true },
      { name: 'JavaScript', tag: 'Active Focus', isSuggested: true },
      { name: 'TypeScript', tag: 'Exploring & Building', isSuggested: true },
      { name: 'SQL', tag: 'Exploring & Building', isSuggested: true },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Intelligent systems, language models, and modern generative AI workflows.',
    accent: 'purple',
    iconName: 'BrainCircuit',
    items: [
      { name: 'Machine Learning', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Deep Learning', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Generative AI', tag: 'Active Focus', isSuggested: true },
      { name: 'NLP', tag: 'Exploring & Building', isSuggested: true },
      { name: 'LLMs', tag: 'Active Focus', isSuggested: true },
      { name: 'RAG', tag: 'Exploring & Building', isSuggested: true },
      { name: 'AI Agents', tag: 'Exploring & Building', isSuggested: true },
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Full-stack web application tooling, APIs, and collaborative version control.',
    accent: 'cyan',
    iconName: 'Layers',
    items: [
      { name: 'React', tag: 'Active Focus', isSuggested: true },
      { name: 'Node.js', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Express', tag: 'Exploring & Building', isSuggested: true },
      { name: 'REST APIs', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Git', tag: 'Active Focus', isSuggested: true },
      { name: 'GitHub', tag: 'Active Focus', isSuggested: true },
    ],
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & DevOps',
    subtitle: 'Cloud platforms, containerization, and reproducible deployment pipelines.',
    accent: 'lime',
    iconName: 'Cloud',
    items: [
      { name: 'AWS', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Azure', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Docker', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Linux', tag: 'Active Focus', isSuggested: true },
      { name: 'CI/CD', tag: 'Exploring & Building', isSuggested: true },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Defensive security principles, web hardening, and vulnerability awareness.',
    accent: 'purple',
    iconName: 'ShieldCheck',
    items: [
      { name: 'Network Security', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Web Security', tag: 'Exploring & Building', isSuggested: true },
      { name: 'Security Fundamentals', tag: 'Active Focus', isSuggested: true },
      { name: 'Vulnerability Assessment', tag: 'Exploring & Building', isSuggested: true },
    ],
  },
  {
    id: 'foundations',
    title: 'Core Strengths (Resume)',
    subtitle: 'Verified personal strengths & work ethic highlighted in my resume.',
    accent: 'cyan',
    iconName: 'Sparkles',
    items: [
      { name: 'Fast Typing', tag: 'Core Foundation', isSuggested: false },
      { name: 'Basic Computer Skills', tag: 'Core Foundation', isSuggested: false },
      { name: 'Quick Learner', tag: 'Core Foundation', isSuggested: false },
      { name: 'Time Management', tag: 'Core Foundation', isSuggested: false },
      { name: 'Willingness to Learn', tag: 'Core Foundation', isSuggested: false },
      { name: 'Teamwork & Consistency', tag: 'Core Foundation', isSuggested: false },
    ],
  },
];
