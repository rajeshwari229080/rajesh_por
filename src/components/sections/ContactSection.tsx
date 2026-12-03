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
  const [subject, setSubject] = useState('Internship / Engineering Inquiry');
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
      `${subject} — from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
    window.location.href = mailtoHref;
    setStatus('sent');
  };

  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono-tech text-xs font-medium text-[#c25922]">Contact</p>
          <h2 className="mt-2 font-serif-display text-3xl text-[#17191c] sm:text-4xl">
            Let&apos;s connect.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lab-panel flex flex-col justify-between rounded-xl p-6 lg:col-span-5">
            <div className="space-y-5">
              <p className="text-sm leading-relaxed text-[#4b5058]">
                I&apos;m open to ECE, embedded systems, IoT, and Python internships or project collaborations. Feel free to reach out directly.
              </p>

              <div className="space-y-2.5 text-sm">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-3 text-[#17191c] hover:border-[#c25922]"
                >
                  <Mail className="h-4 w-4 text-[#c25922]" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-3 text-[#17191c] hover:border-[#c25922]"
                >
                  <Phone className="h-4 w-4 text-[#0d9488]" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-3 text-[#17191c] hover:border-[#c25922]"
                >
                  <Linkedin className="h-4 w-4 text-[#0d9488]" aria-hidden="true" />
                  <span>{PROFILE.linkedinHandle}</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg border border-[#e5e0d6] bg-[#faf8f5] p-3 text-[#17191c] hover:border-[#c25922]"
                >
                  <Github className="h-4 w-4 text-[#4b5058]" aria-hidden="true" />
                  <span>github.com/{PROFILE.githubHandle}</span>
                </a>
              </div>
            </div>

            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-[#cfc8ba] bg-white px-4 py-2.5 text-sm font-semibold text-[#17191c] hover:border-[#c25922] hover:text-[#c25922]"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lab-panel space-y-4 rounded-xl p-6 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-[#4b5058]">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Rajeshwari M"
                  className="mt-1.5 w-full rounded-lg border border-[#cfc8ba] bg-[#faf8f5] px-3.5 py-2.5 text-sm text-[#17191c] placeholder:text-[#767b84] focus:border-[#c25922] focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-[#c25922]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-[#4b5058]">
                  Email address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-lg border border-[#cfc8ba] bg-[#faf8f5] px-3.5 py-2.5 text-sm text-[#17191c] placeholder:text-[#767b84] focus:border-[#c25922] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-[#c25922]">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#4b5058]">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#cfc8ba] bg-[#faf8f5] px-3.5 py-2.5 text-sm text-[#17191c] focus:border-[#c25922] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#4b5058]">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a short note..."
                className="mt-1.5 w-full rounded-lg border border-[#cfc8ba] bg-[#faf8f5] px-3.5 py-2.5 text-sm text-[#17191c] placeholder:text-[#767b84] focus:border-[#c25922] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-[#c25922]">{errors.message}</p>}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-lg bg-[#c25922] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#a94b1a] disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === 'submitting' ? 'Sending...' : 'Send message'}
              </button>

              {status === 'sent' && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0f766e]" role="status">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Ready — email client opened.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
