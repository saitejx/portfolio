import { useState } from 'react';
import { profile } from '../data/content';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', _gotcha: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Hidden honeypot check (FR-CON-03)
    if (form._gotcha) {
      setStatus({ state: 'success', text: 'Message received. Thank you!' });
      return;
    }

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ state: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus({ state: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (!profile.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
      const body = encodeURIComponent(`${trimmedMessage}\n\nFrom: ${trimmedName} (${trimmedEmail})`);
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${subject}&body=${body}`;
      const opened = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      if (!opened) {
        window.location.href = gmailUrl;
      }
      setStatus({
        state: 'success',
        text: 'Opening Gmail with your pre-filled draft.',
      });
      return;
    }

    setStatus({ state: 'submitting', text: '' });

    try {
      const response = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setForm({ name: '', email: '', message: '', _gotcha: '' });
      setStatus({
        state: 'success',
        text: 'Thanks for reaching out — your message has been sent.',
      });
    } catch {
      setStatus({
        state: 'error',
        text: `Unable to send right now. You can email me directly at ${profile.email}.`,
      });
    }
  };

  const isSubmitting = status.state === 'submitting';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-content border-t border-line px-6 py-24 lg:px-10 lg:py-32"
    >
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left editorial column */}
        <div className="lg:col-span-5">
          <h2
            id="contact-heading"
            className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Let&apos;s talk.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted sm:text-base">
            Whether it&apos;s a full-time role, internship, or project collaboration, my inbox is
            open.
          </p>

          {/* Email + Copy button */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-base font-semibold text-ink underline-offset-4 hover:underline sm:text-lg"
            >
              {profile.email} <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex h-9 items-center justify-center rounded-lg border border-line-strong px-2.5 text-xs font-mono text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          {/* Social & Resume links */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-ink-muted">
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              LinkedIn ↗
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-ink"
            >
              GitHub ↗
            </a>
            <a
              href={profile.resumeUrl}
              download="Telukutla-Saiteja-Resume.pdf"
              className="transition-colors hover:text-ink"
            >
              Resume ↓
            </a>
          </div>
        </div>

        {/* Right borderless underline form */}
        <div className="lg:col-span-7">
          <form noValidate onSubmit={handleSubmit} className="space-y-8">
            {/* Hidden honeypot field (FR-CON-03) */}
            <input
              type="text"
              name="_gotcha"
              value={form._gotcha}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-ink"
                >
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="What should I call you?"
                  className="mt-3 w-full border-b border-line-strong bg-transparent pb-3 text-sm text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-ink"
                >
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="mt-3 w-full border-b border-line-strong bg-transparent pb-3 text-sm text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-ink"
              >
                What do you have in mind?
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={handleChange}
                placeholder="A little about your opportunity or project..."
                className="mt-3 w-full resize-y border-b border-line-strong bg-transparent pb-3 text-sm text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
              />
            </div>

            {status.text && (
              <p
                role="status"
                className={`text-sm ${status.state === 'error' ? 'text-red-400' : 'text-ink'}`}
              >
                {status.text}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-ink px-6 py-3.5 text-sm font-semibold text-surface transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
            >
              <span>
                {isSubmitting
                  ? 'Sending...'
                  : profile.formEndpoint
                    ? 'Send message'
                    : 'Create email draft'}
              </span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
