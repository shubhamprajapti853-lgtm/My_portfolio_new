import { personalInfo } from '@/data';

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  mode: 'endpoint' | 'mailto';
  message: string;
}

/**
 * Submits contact messages securely:
 * 1. If VITE_CONTACT_ENDPOINT is configured (e.g., Formspree or your Express API),
 *    sends a POST JSON request without embedding private credentials in the client.
 * 2. Otherwise, opens a pre-filled mailto: draft addressed to Shubham's verified email.
 */
export async function submitContactMessage(
  payload: ContactFormPayload,
): Promise<ContactSubmitResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        subject: payload.subject,
        message: payload.message,
      }),
    });

    if (!response.ok) {
      throw new Error(`Submission failed with status ${response.status}. Please try direct email.`);
    }

    return {
      ok: true,
      mode: 'endpoint',
      message: 'Message delivered successfully. Shubham will get back to you soon!',
    };
  }

  const subject = encodeURIComponent(`[Portfolio] ${payload.subject}`);
  const body = encodeURIComponent(
    `Hi Shubham,\n\nMy name is ${payload.name} (${payload.email}).\n\n${payload.message}\n`,
  );
  window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

  return {
    ok: true,
    mode: 'mailto',
    message: `Your email client has been opened with a pre-filled message to ${personalInfo.email}.`,
  };
}
