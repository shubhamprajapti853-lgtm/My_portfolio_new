import type { SocialLink } from '@/types/portfolio';

/**
 * SOCIAL & CONTACT LINKS
 * ---------------------------------------------------------------------------
 * Replace the LinkedIn, GitHub, and Instagram URLs below with your real profile links.
 * Your verified email address from your resume is already pre-configured.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'shubhamprajapti853@gmail.com',
    url: 'mailto:shubhamprajapti853@gmail.com',
    isPlaceholder: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/your-github-username',
    url: 'https://github.com/',
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/your-linkedin-handle',
    url: 'https://www.linkedin.com/',
    isPlaceholder: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@your_instagram_handle',
    url: 'https://www.instagram.com/',
    isPlaceholder: true,
  },
];
