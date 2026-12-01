import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';

export default function ContactSection({ owner }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    companyWebsite: '', // Honeypot field (must remain empty)
  });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard fallback
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: 'loading', text: 'Sending your message...' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          text: data.error || 'Could not send message. Please check your inputs.',
        });
        return;
      }

      setStatus({
        type: 'success',
        text: data.message || 'Thank you! Your message has been sent.',
      });
      setForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        companyWebsite: '',
      });
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while sending. You can also email directly.',
      });
    }
  }

  return (
    <section id="contact" className="border-t border-[#E5E7EB] py-18">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-8">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#4F46E5]">
            05 · Contact
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mt-2 max-w-xl text-sm text-gray-600">
            Open to Software Developer opportunities, MERN stack roles, and technical
            collaborations.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="space-y-4">
              <div className="editorial-card flex items-center justify-between rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <a
                      href={`mailto:${owner.email}`}
                      className="text-sm font-medium text-[#111827] hover:text-[#4F46E5]"
                    >
                      {owner.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="rounded-lg border border-[#E5E7EB] bg-gray-50 p-2 text-gray-600 hover:bg-gray-100"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="editorial-card flex items-center gap-3 rounded-2xl p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-[#4F46E5]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="text-sm font-medium text-[#111827]">{owner.location}</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={owner.github}
                target="_blank"
                rel="noreferrer"
                className="editorial-card flex items-center justify-center gap-2 rounded-2xl py-4 text-xs font-semibold text-[#111827] transition hover:border-gray-300 hover:bg-gray-50"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={owner.linkedin}
                target="_blank"
                rel="noreferrer"
                className="editorial-card flex items-center justify-center gap-2 rounded-2xl py-4 text-xs font-semibold text-[#111827] transition hover:border-gray-300 hover:bg-gray-50"
              >
                <Linkedin className="h-4 w-4 text-[#4F46E5]" />
                LinkedIn
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="editorial-card rounded-2xl p-6 sm:p-7 lg:col-span-7"
          >
            {/* Honeypot field hidden from human users */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="company-website">Company Website</label>
              <input
                id="company-website"
                name="companyWebsite"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.companyWebsite}
                onChange={(e) => setForm({ ...form, companyWebsite: e.target.value })}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-gray-700">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2 text-sm text-[#111827] placeholder-gray-400 outline-none transition focus:border-[#4F46E5] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={120}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2 text-sm text-[#111827] placeholder-gray-400 outline-none transition focus:border-[#4F46E5] focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-gray-700">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                minLength={2}
                maxLength={120}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Role inquiry / collaboration"
                className="w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2 text-sm text-[#111827] placeholder-gray-400 outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
            </div>

            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="contact-message" className="text-xs font-medium text-gray-700">
                  Message
                </label>
                <span className="font-mono text-[11px] text-gray-400">
                  {form.message.length}/1000
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={4}
                required
                minLength={10}
                maxLength={1000}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your message here (minimum 10 characters)..."
                className="w-full resize-none rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2 text-sm text-[#111827] placeholder-gray-400 outline-none transition focus:border-[#4F46E5] focus:bg-white"
              />
            </div>

            {status.type !== 'idle' && (
              <div
                className={`mt-4 rounded-lg border px-3.5 py-2.5 text-xs font-medium ${
                  status.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : status.type === 'error'
                    ? 'border-rose-200 bg-rose-50 text-rose-700'
                    : 'border-indigo-200 bg-indigo-50 text-[#4F46E5]'
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'loading'}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#4338CA] disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status.type === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
