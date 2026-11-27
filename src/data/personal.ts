import type { JourneyMilestone, PersonalInfo } from '@/types/portfolio';

/**
 * CENTRALIZED PERSONAL INFORMATION
 * ---------------------------------------------------------------------------
 * Update your bio, availability badge, roles, contact info, and narrative here.
 * Verified details below are sourced directly from Shubham_Prajapati_Resume.pdf
 * and your portfolio specification.
 */
export const personalInfo: PersonalInfo = {
  name: 'Shubham Prajapati',
  shortName: 'Shubham',
  greeting: "Hey, I'm Shubham Prajapati.",
  heroHeading: 'Building Intelligent Digital Experiences.',
  heroSubheading:
    'First-year B.Tech Computer Science & Engineering student at Galgotias University, passionate about Software Development, AI / Machine Learning, Generative AI, Cloud Computing, and Cybersecurity.',
  headline: 'B.Tech CSE Student • Software Developer & AI Engineering Enthusiast',
  animatedRoles: [
    'Software Developer',
    'AI Engineer',
    'ML Developer',
    'GenAI Explorer',
    'Technology Enthusiast',
  ],
  floatingLabels: [
    'Python',
    'Generative AI',
    'LLMs & RAG',
    'React + TypeScript',
    'Cloud & DevOps',
    'Cybersecurity',
  ],
  location: 'Pari Chowk, Greater Noida, Uttar Pradesh',
  phone: '9546544057',
  email: 'shubhamprajapti853@gmail.com',
  availability: {
    isOpen: true,
    // Edit this status text anytime (e.g., "Open for Summer Internships 2027")
    label: 'Open to Internships & Opportunities',
    detail: 'Actively seeking practical software & AI engineering roles and real-world projects.',
  },
  careerObjective:
    'Motivated first-year B.Tech Computer Science and Engineering student at Galgotias University, seeking opportunities to develop technical skills, gain practical experience, and learn through real-world projects. A quick learner with good typing speed and a strong interest in building a career in the technology field.',
  aboutIntro:
    'I am Shubham Prajapati, currently pursuing my B.Tech in Computer Science & Engineering (1st Year) at Galgotias University, Greater Noida. I am building a strong engineering foundation while exploring how modern software systems, machine learning, and generative AI solve real-world problems.',
  journeySummary:
    'My journey started with a deep curiosity for computers, programming, and web development. As a first-year CSE student, I focus on turning fundamentals into clean, maintainable code and hands-on experiments across Python, full-stack web engineering, and AI workflows.',
  aiEngineeringInterest:
    'I am especially drawn to Artificial Intelligence, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and building secure, cloud-ready software products where intelligent automation feels effortless for end users.',
  learningPhilosophy:
    'Learn fast, stay consistent, and build in the open. I believe real understanding comes from breaking down systems, shipping small projects iteratively, writing clear documentation, and welcoming constructive feedback.',
  careerGoals:
    'Gain hands-on industry exposure through software and AI/ML internships, contribute to impactful real-world engineering teams, and grow into a well-rounded Software Developer and AI Engineer with strong security and cloud awareness.',
  strengths: [
    'Quick learner',
    'Consistent and responsible',
    'Interested in learning new technologies',
    'Good typing speed',
    'Positive attitude toward learning and teamwork',
  ],
  careerInterests: [
    'Computer Science & Technology',
    'Software Development',
    'Programming',
    'Web Development',
    'Information Technology',
  ],
  primaryDomains: [
    'Python Development',
    'Machine Learning',
    'Artificial Intelligence',
    'Generative AI',
    'Large Language Models (LLMs)',
    'Cybersecurity',
    'Cloud Computing',
    'Backend Development',
    'Software Engineering',
  ],
};

/**
 * ABOUT TIMELINE MILESTONES
 * ---------------------------------------------------------------------------
 * Add new milestones at the top or bottom as your academic and career journey grows.
 */
export const journeyMilestones: JourneyMilestone[] = [
  {
    phase: 'Present • 1st Year',
    title: 'B.Tech in Computer Science & Engineering',
    description:
      'Pursuing undergraduate CSE studies at Galgotias University, Greater Noida, focusing on programming fundamentals, problem-solving, and web technologies.',
    accent: 'lime',
  },
  {
    phase: 'Current Focus',
    title: 'Exploring Software, AI & Cybersecurity',
    description:
      'Actively building foundational skills across Python, React/TypeScript, Machine Learning, Generative AI concepts, Cloud basics, and Security fundamentals.',
    accent: 'cyan',
  },
  {
    phase: 'Next Chapter • Editable Goal',
    title: 'Internships & Real-World Engineering Projects',
    description:
      'Seeking collaborative internship opportunities to apply classroom fundamentals in production software and AI workflows. Update this card with your upcoming internship!',
    accent: 'purple',
    isPlaceholder: true,
  },
];
