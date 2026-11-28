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
// Simple in-memory rate limiter (resets on page reload — sufficient for static SPA)
let _lastSubmitAt = 0;
const RATE_LIMIT_MS = 30_000; // 30 s between submissions

function sanitize(str: string): string {
  return str.replace(/[<>]/g, '').trim().slice(0, 2000);
}

export async function submitContactMessage(
  payload: ContactFormPayload,
): Promise<ContactSubmitResult> {
  const now = Date.now();
  if (now - _lastSubmitAt < RATE_LIMIT_MS) {
    throw new Error('Please wait a moment before sending another message.');
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: sanitize(payload.name),
        email: sanitize(payload.email),
        subject: sanitize(payload.subject),
        message: sanitize(payload.message),
      }),
    });

    if (!response.ok) {
      throw new Error(`Submission failed with status ${response.status}. Please try direct email.`);
    }

    _lastSubmitAt = now;
    return {
      ok: true,
      mode: 'endpoint',
      message: 'Message delivered successfully. Shubham will get back to you soon!',
    };
  }

  const subject = encodeURIComponent(`[Portfolio] ${sanitize(payload.subject)}`);
  const body = encodeURIComponent(
    `Hi Shubham,\n\nMy name is ${sanitize(payload.name)} (${sanitize(payload.email)}).\n\n${sanitize(payload.message)}\n`,
  );
  _lastSubmitAt = now;
  window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;

  return {
    ok: true,
    mode: 'mailto',
    message: `Your email client has been opened with a pre-filled message to ${personalInfo.email}.`,
  };
}
