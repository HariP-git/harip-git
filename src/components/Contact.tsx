import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Linkedin,
  Github,
  Code2,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function Contact() {
  const { brand, socials } = PORTFOLIO_DATA;
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError(null);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setIsSending(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(brand.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            _replyto: form.email.trim(),
            _subject: `[Portfolio] ${form.subject.trim()}`,
            subject: form.subject.trim(),
            message: form.message.trim(),
            _template: 'table',
          }),
        }
      );

      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;

      if (!response.ok || (data && data.success === false) || (data && data.success === 'false')) {
        throw new Error(
          data?.message || 'Unable to send automatically right now. Please try the email app option below.'
        );
      }

      setSubmitted(true);
    } catch (err) {
      setSendError(
        err instanceof Error
          ? err.message
          : 'Network error while sending. You can send directly using your email client below.'
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSendError(null);
    setSubmitted(false);
  };

  const mailtoUrl = `mailto:${brand.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Hari Prasath,\n\n${form.message}\n\nBest,\n${form.name} (${form.email})`
  )}`;

  return (
    <motion.section
      id="contact"
      aria-labelledby="contact-heading"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5 }}
      className="overflow-hidden rounded-[26px] border border-[#E6E0F7] bg-white p-6 shadow-cardPurple sm:p-8 dark:border-[#342A58] dark:bg-[#1B1536]"
    >
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Royal Purple Contact Info Card */}
        <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#4C1D95] via-[#5E28B5] to-[#7653D6] p-6 text-white shadow-softPurple lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-[#E6E0F7]">
              <Mail className="h-3 w-3" />
              <span>Let&apos;s Connect</span>
            </span>

            <h2
              id="contact-heading"
              className="mt-3 text-2xl font-bold leading-snug tracking-tight text-white"
            >
              Let&apos;s Build Something Together
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-[#E6E0F7]/90">
              Open to Software Developer roles, backend &amp; AI engineering
              collaborations, and impactful product builds.
            </p>

            <div className="mt-5 space-y-3 text-xs">
              <a
                href={socials.email}
                className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5 transition-colors hover:bg-white/20"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E6E0F7]" />
                <span className="truncate font-medium">{brand.email}</span>
              </a>

              <div className="flex items-center gap-3 rounded-xl bg-white/10 p-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#E6E0F7]" />
                <span className="font-medium">{brand.location}</span>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E6E0F7]/80">
              Developer Profiles
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/25"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/25"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-white/25"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Validated Contact Form with Automatic Email Dispatch */}
        <div className="lg:col-span-7">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-full flex-col justify-center rounded-2xl border border-[#E6E0F7] bg-[#F7F6FC] p-6 text-center dark:border-[#342A58] dark:bg-[#231B42]"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#4C1D95] to-[#7653D6] text-white shadow-sm">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#25213D] dark:text-white">
                Message Sent Successfully!
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#77738A] dark:text-[#C5BEE0]">
                Your message has been sent directly to{' '}
                <span className="font-semibold text-[#4C1D95] dark:text-[#C4B5FD]">
                  {brand.email}
                </span>
                . Thank you for reaching out — I&apos;ll get back to you soon.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-all hover:brightness-110"
                >
                  Send Another Message
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-xs font-semibold text-[#25213D] dark:text-[#E6E0F7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] px-3.5 py-2.5 text-xs text-[#25213D] placeholder:text-[#77738A] focus:border-[#7653D6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7653D6]/20 dark:border-[#342A58] dark:bg-[#231B42] dark:text-white dark:placeholder:text-[#9D93C2]"
                  />
                  {errors.name && (
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-xs font-semibold text-[#25213D] dark:text-[#E6E0F7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] px-3.5 py-2.5 text-xs text-[#25213D] placeholder:text-[#77738A] focus:border-[#7653D6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7653D6]/20 dark:border-[#342A58] dark:bg-[#231B42] dark:text-white dark:placeholder:text-[#9D93C2]"
                  />
                  {errors.email && (
                    <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                      <AlertCircle className="h-3 w-3 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1 block text-xs font-semibold text-[#25213D] dark:text-[#E6E0F7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Project collaboration, internship, or role inquiry"
                  className="w-full rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] px-3.5 py-2.5 text-xs text-[#25213D] placeholder:text-[#77738A] focus:border-[#7653D6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7653D6]/20 dark:border-[#342A58] dark:bg-[#231B42] dark:text-white dark:placeholder:text-[#9D93C2]"
                />
                {errors.subject && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3 w-3 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-xs font-semibold text-[#25213D] dark:text-[#E6E0F7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full resize-none rounded-xl border border-[#E6E0F7] bg-[#F7F6FC] px-3.5 py-2.5 text-xs text-[#25213D] placeholder:text-[#77738A] focus:border-[#7653D6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7653D6]/20 dark:border-[#342A58] dark:bg-[#231B42] dark:text-white dark:placeholder:text-[#9D93C2]"
                />
                {errors.message && (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                    <AlertCircle className="h-3 w-3 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {sendError && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[11.5px] text-rose-700 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-300">
                  <span className="flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{sendError}</span>
                  </span>
                  <a
                    href={mailtoUrl}
                    className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 hover:text-rose-900 dark:hover:text-white"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Open Email App</span>
                  </a>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-[11px] text-[#77738A] dark:text-[#A69DC7]">
                  Direct delivery to {brand.email}
                </span>
                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4C1D95] to-[#7653D6] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(118,83,214,0.34)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(118,83,214,0.45)] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </motion.section>
  );
}
