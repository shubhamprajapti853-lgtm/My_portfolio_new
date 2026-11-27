import { resumeConfig } from '@/data';

/**
 * Triggers a clean browser download for the static PDF resume in /public.
 */
export function downloadResumePdf(): void {
  const link = document.createElement('a');
  link.href = resumeConfig.pdfPath;
  link.download = resumeConfig.downloadFilename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
