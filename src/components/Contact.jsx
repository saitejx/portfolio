import { useState } from 'react';
import { profile } from '../data/content';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '', _gotcha: '' });
  const [status, setStatus] = useState({ state: 'idle', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({
        state: 'success',
        text: 'Opening your email client to send the message.',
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
      className="mx-auto max-w-content border-t border-line px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-3 text-xs font-mono uppercase tracking-[0.22em] text-ink-subtle">
            06 / Contact
          </p>
          <h2
            id="contact-heading"
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl"
          >
            Let&apos;s talk.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
            Open to software engineering, VLSI/embedded internships, and open-source collaborations.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.resumeUrl}
              download="Telukutla-Saiteja-Resume.pdf"
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition-transform hover:scale-[1.02]"
            >
              Download Resume
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full border border-line-strong px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Email Me
            </a>
          </div>

          <ul className="mt-10 space-y-3 border-t border-line pt-6 text-sm">
            <li>
              <span className="font-mono text-ink-subtle">Email: </span>
              <a
                href={`mailto:${profile.email}`}
                className="break-all text-ink underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </li>
            <li>
              <span className="font-mono text-ink-subtle">GitHub: </span>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline-offset-4 hover:underline"
              >
                {profile.links.github.replace('https://', '')} ↗
              </a>
            </li>
            <li>
              <span className="font-mono text-ink-subtle">LinkedIn: </span>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline-offset-4 hover:underline"
              >
                {profile.links.linkedin.replace('https://www.', '')} ↗
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-surface-card p-6 sm:p-8"
          >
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

            <div className="space-y-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="mt-2 w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-ink focus:outline-none"
                />
              </div>

              {status.text && (
                <p
                  role="status"
                  className={`text-sm ${
                    status.state === 'error' ? 'text-red-400' : 'text-ink'
                  }`}
                >
                  {status.text}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-ink px-6 py-3 text-sm font-semibold text-surface transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
