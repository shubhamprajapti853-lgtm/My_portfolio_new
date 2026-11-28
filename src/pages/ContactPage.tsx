import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import { personalInfo, socialLinks } from '@/data';
import { submitContactMessage } from '@/services/contactService';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const SOCIAL_ICONS = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatusMessage(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await submitContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });
      setStatusMessage({ type: 'success', text: result.message });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (error) {
      setStatusMessage({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : 'Unable to send message right now. Please email directly.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard may be blocked in restricted contexts; fallback mailto remains available.
    }
  };

  return (
    <>
      <SeoHead
        title="Contact"
        description="Get in touch with Shubham Prajapati for internships, software development, AI/ML collaborations, or project inquiries."
        path="/contact"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Get In Touch"
            title="Let's Connect"
            subtitle="Have an internship opportunity, collaboration idea, or question? Send a message or reach out directly."
          />
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details & Socials */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="bento-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-white">Direct Contact</h2>
              <p className="mt-2 text-sm text-zinc-400">{personalInfo.availability.detail}</p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail className="h-5 w-5 shrink-0 text-lime-neon" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-zinc-500">Email</p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="block truncate text-sm font-medium text-white hover:text-lime-neon"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-obsidian-900 px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-lime-neon" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
                  <Phone className="h-5 w-5 shrink-0 text-cyan-neon" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase text-zinc-500">Phone</p>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-sm font-medium text-white hover:text-cyan-300"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-obsidian-950/75 p-4">
                  <MapPin className="h-5 w-5 shrink-0 text-purple-300" aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[11px] uppercase text-zinc-500">Location</p>
                    <p className="text-sm font-medium text-white">{personalInfo.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-6">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-neon px-5 py-3 text-sm font-semibold text-obsidian-950 shadow-glow-lime transition-colors hover:bg-lime-soft"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send Direct Email
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="bento-card rounded-3xl p-6">
              <h3 className="font-display text-lg font-semibold text-white">Social Profiles</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {socialLinks.map((social) => {
                  const Icon = SOCIAL_ICONS[social.id];
                  const isExternal = social.url.startsWith('http');
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-obsidian-950/75 p-3.5 transition-colors hover:border-lime-neon/40"
                    >
                      <Icon className="h-4 w-4 shrink-0 text-lime-neon" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white">{social.label}</p>
                        <p className="truncate font-mono text-[11px] text-zinc-400">
                          {social.handle}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bento-card space-y-5 rounded-3xl p-6 sm:p-8"
            >
              <div>
                <h2 className="font-display text-xl font-semibold text-white">Send a Message</h2>
                <p className="mt-1 text-xs text-zinc-400">
                  Validated client-side. Uses secure optional endpoint configuration or falls back
                  to your default email app without exposing private keys.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Recruiter / Collaborator"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-lime-neon/50 focus:outline-none"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-lime-neon/50 focus:outline-none"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship Opportunity / Project Collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-lime-neon/50 focus:outline-none"
                />
                {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or how we can work together..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-y rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-lime-neon/50 focus:outline-none"
                />
                {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-sm ${
                    statusMessage.type === 'success'
                      ? 'border-lime-neon/35 bg-lime-neon/10 text-lime-neon'
                      : 'border-rose-500/35 bg-rose-500/10 text-rose-300'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-lime-neon px-6 py-3.5 text-sm font-semibold text-obsidian-950 shadow-glow-lime transition-colors hover:bg-lime-soft disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
