import { type FormEvent, useState } from 'react';
import { CheckCircle2, FileDown, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function validateContactForm(name: string, email: string, message: string): FormErrors {
  const errors: FormErrors = {};
  if (name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Engineering Collaboration');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(name, email, message);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, subject, message }),
        });
        if (res.ok) {
          setStatus('sent');
          setName('');
          setEmail('');
          setMessage('');
          return;
        }
      } catch {
        // Fall through to mailto relay
      }
    }

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[E-CORE] ${subject} — from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailtoHref;
    setStatus('sent');
  };

  return (
    <section id="contact" className="relative overflow-hidden py-16 lg:py-24">
      {/* Animated Circuit SVG Backdrop */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 1200 500"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 120 H260 L320 180 H640 L700 120 H1200"
          stroke="#22d3ee"
          strokeWidth="1.5"
          strokeDasharray="8 6"
        />
        <path
          d="M0 360 H380 L430 300 H840 L900 360 H1200"
          stroke="#10b981"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle cx="320" cy="180" r="4" fill="#22d3ee" />
        <circle cx="700" cy="120" r="4" fill="#22d3ee" />
        <circle cx="430" cy="300" r="4" fill="#10b981" />
        <circle cx="900" cy="360" r="4" fill="#10b981" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-cyan-400">
            08 // PROFESSIONAL CONNECTION
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-slate-50 sm:text-4xl">
            LET&apos;S ENGINEER WHAT COMES NEXT.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lab-panel flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-slate-300">
                Open to Electrical &amp; Computer Engineering internships, embedded systems &amp; IoT collaborations, and Python full-stack / data engineering roles.
              </p>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Phone className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span>github.com/{PROFILE.githubHandle}</span>
                </a>
                <div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 p-3 text-slate-300">
                  <Linkedin className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>LinkedIn: {PROFILE.fullName} (ECE, Anna University)</span>
                </div>
              </div>
            </div>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 hover:bg-cyan-500/20"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lab-panel lab-panel-active space-y-4 rounded-2xl p-6 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block font-mono-tech text-xs text-slate-300">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Dr. / Eng. Name"
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-amber-400">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono-tech text-xs text-slate-300">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-amber-400">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block font-mono-tech text-xs text-slate-300">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block font-mono-tech text-xs text-slate-300">
                Technical Inquiry / Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share project details, internship opportunities, or technical questions..."
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-amber-400">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === 'submitting' ? 'Transmitting...' : 'Transmit Message'}
              </button>

              {status === 'sent' && (
                <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs text-emerald-300" role="status">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Signal ready — email client / relay triggered.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
