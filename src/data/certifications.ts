import type { CertificationItem } from '@/types/portfolio';

/**
 * CERTIFICATIONS DATA (EDITABLE TEMPLATES)
 * ---------------------------------------------------------------------------
 * No fake certifications are generated. Replace these templates with your
 * verified certificates, credential IDs, and verification URLs in src/data/certifications.ts.
 */
export const certificationsList: CertificationItem[] = [
  {
    id: 'cert-template-ai',
    name: '[Placeholder: AI / Machine Learning Certification]',
    organization: '[Issuing Organization — e.g., Coursera / Google / Microsoft]',
    issueDate: '[Month Year]',
    credentialId: '[Add Credential ID]',
    credentialUrl: '',
    accent: 'lime',
    skillsCovered: ['Artificial Intelligence', 'Machine Learning', 'Python'],
    isPlaceholder: true,
  },
  {
    id: 'cert-template-cloud',
    name: '[Placeholder: Cloud Computing Fundamentals]',
    organization: '[Issuing Organization — e.g., AWS / Azure]',
    issueDate: '[Month Year]',
    credentialId: '[Add Credential ID]',
    credentialUrl: '',
    accent: 'cyan',
    skillsCovered: ['Cloud Computing', 'Linux', 'Deployment'],
    isPlaceholder: true,
  },
  {
    id: 'cert-template-security',
    name: '[Placeholder: Cybersecurity Essentials]',
    organization: '[Issuing Organization — e.g., Cisco / ISC2 / TryHackMe]',
    issueDate: '[Month Year]',
    credentialId: '[Add Credential ID]',
    credentialUrl: '',
    accent: 'purple',
    skillsCovered: ['Network Security', 'Web Security', 'Security Fundamentals'],
    isPlaceholder: true,
  },
];
