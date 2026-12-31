import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import {
  shouldShowSocialLink,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioHelpers';

interface ToastState {
  message: string;
  tone: 'success' | 'info';
}

export function Contact() {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'submitting' | 'succeeded' | 'error'
  >('idle');
  const [submitMessage, setSubmitMessage] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (message: string, tone: ToastState['tone'] = 'success') => {
    setToast({ message, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 4200);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.meta.email);
      setCopiedEmail(true);
      showToast(portfolio.contact.copiedLabel, 'success');
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showToast(`Email: ${portfolio.meta.email}`, 'info');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formValues);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitStatus('submitting');
    setSubmitMessage('');
    const endpoint = portfolio.contact.formEndpoint.trim();

    if (!endpoint) {
      setSubmitStatus('error');
      setSubmitMessage(
        `Form endpoint is unavailable. Please email ${portfolio.meta.email} directly.`
      );
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formValues.name.trim(),
          email: formValues.email.trim(),
          message: formValues.message.trim(),
        }),
      });

      if (!res.ok) {
        let serverError = '';
        try {
          const data = (await res.json()) as {
            error?: string;
            errors?: Array<{ message?: string }>;
          };
          serverError =
            data.errors?.map((item) => item.message).filter(Boolean).join(' ') ||
            data.error ||
            '';
        } catch {
          serverError = '';
        }
        throw new Error(serverError || 'Submission failed');
      }

      setFormValues({ name: '', email: '', message: '' });
      setSubmitStatus('succeeded');
      setSubmitMessage("Message sent! Thanks for reaching out — I'll get back to you soon.");
      showToast('Message sent! Thanks for reaching out.', 'success');
    } catch (err) {
      const fallback =
        err instanceof Error && err.message && err.message !== 'Submission failed'
          ? err.message
          : `Could not send your message right now. Please email ${portfolio.meta.email} directly using the copy button.`;
      setSubmitStatus('error');
      setSubmitMessage(fallback);
      showToast(`Unable to send right now. You can copy ${portfolio.meta.email}.`, 'info');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const profileSocials = portfolio.socialLinks.filter(
    (s) => s.id !== 'email' && shouldShowSocialLink(s.url)
  );

  return (
    <>
      <section id="contact" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="card-surface rounded-2xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
          >
            {/* Left Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] [text-wrap:balance]">
                  {portfolio.contact.title}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {portfolio.contact.subtitle}
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-[#FAFAFA]">
                  <span className="w-9 h-9 rounded-lg bg-[#F59E0B]/12 border border-[#F59E0B]/25 text-[#D97706] dark:text-[#F59E0B] inline-flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <span>{portfolio.meta.locationFull}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="flex items-center gap-3 text-sm text-zinc-700 dark:text-[#FAFAFA] min-w-0">
                    <span className="w-9 h-9 rounded-lg bg-[#F59E0B]/12 border border-[#F59E0B]/25 text-[#D97706] dark:text-[#F59E0B] inline-flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <a
                      href={`mailto:${portfolio.meta.email}`}
                      className="font-mono text-xs sm:text-sm hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors break-all"
                    >
                      {portfolio.meta.email}
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-zinc-900/20 dark:border-white/25 bg-white/80 dark:bg-white/[0.04] text-[#18181B] dark:text-[#FAFAFA] hover:border-[#D97706] dark:hover:border-white hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D97706] dark:text-[#F59E0B]" />
                        {portfolio.contact.copiedLabel}
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        {portfolio.contact.copyButtonLabel}
                      </>
                    )}
                  </button>
                </div>

                {profileSocials.map((social) => (
                  <div
                    key={social.id}
                    className="flex items-center gap-3 text-sm text-zinc-700 dark:text-[#FAFAFA]"
                  >
                    <span className="w-9 h-9 rounded-lg bg-[#F59E0B]/12 border border-[#F59E0B]/25 text-[#D97706] dark:text-[#F59E0B] inline-flex items-center justify-center shrink-0">
                      {social.icon === 'github' ? (
                        <Github className="w-4 h-4" />
                      ) : (
                        <Linkedin className="w-4 h-4" />
                      )}
                    </span>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs sm:text-sm hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors"
                    >
                      {social.label}: {social.handle}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Validated Contact Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 space-y-4"
              aria-label="Contact form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-zinc-700 dark:text-[#A1A1AA]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formValues.name}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      if (submitStatus !== 'idle') setSubmitStatus('idle');
                    }}
                    placeholder={portfolio.contact.placeholders.name}
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-white/[0.03] border border-zinc-900/20 dark:border-white/[0.14] text-[#18181B] dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-[#71717A] focus:outline-none focus:border-[#18181B] dark:focus:border-white transition-colors"
                  />
                  {errors.name && (
                    <p className="text-xs text-rose-600 dark:text-amber-400">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-zinc-700 dark:text-[#A1A1AA]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      if (submitStatus !== 'idle') setSubmitStatus('idle');
                    }}
                    placeholder={portfolio.contact.placeholders.email}
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-white/[0.03] border border-zinc-900/20 dark:border-white/[0.14] text-[#18181B] dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-[#71717A] focus:outline-none focus:border-[#18181B] dark:focus:border-white transition-colors"
                  />
                  {errors.email && (
                    <p className="text-xs text-rose-600 dark:text-amber-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-zinc-700 dark:text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formValues.message}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    if (submitStatus !== 'idle') setSubmitStatus('idle');
                  }}
                  placeholder={portfolio.contact.placeholders.message}
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-white dark:bg-white/[0.03] border border-zinc-900/20 dark:border-white/[0.14] text-[#18181B] dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-[#71717A] focus:outline-none focus:border-[#18181B] dark:focus:border-white transition-colors resize-y"
                />
                {errors.message && (
                  <p className="text-xs text-rose-600 dark:text-amber-400">{errors.message}</p>
                )}
              </div>

              {submitStatus === 'succeeded' && submitMessage && (
                <div
                  role="status"
                  className="rounded-xl border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-4 py-3 text-sm text-[#18181B] dark:text-[#FAFAFA] flex items-center gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0" />
                  <span>{submitMessage}</span>
                </div>
              )}

              {submitStatus === 'error' && submitMessage && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-800 dark:text-rose-200"
                >
                  {submitMessage}
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold bg-[#F59E0B] hover:bg-[#EA580C] text-[#0A0A0A] border border-transparent hover:border-white/85 disabled:opacity-60 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                >
                  <Send className="w-4 h-4" />
                  {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-5 sm:px-8 border-t border-zinc-900/10 dark:border-white/10">
        <div className="mx-auto max-w-6xl text-center text-sm text-zinc-600 dark:text-[#A1A1AA]">
          {portfolio.footer.note}
        </div>
      </footer>

      {/* Floating Circular Back-to-Top Button with 👆 */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label={portfolio.footer.backToTopLabel}
            title={portfolio.footer.backToTopLabel}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full inline-flex items-center justify-center bg-[#F59E0B] hover:bg-[#EA580C] text-[#0A0A0A] border border-white/25 hover:border-white shadow-lg shadow-black/40 hover:-translate-y-0.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <span className="text-xl leading-none select-none" aria-hidden="true">
              {portfolio.footer.backToTopEmoji}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] sm:max-w-md px-4 py-3 rounded-xl border border-zinc-900/15 dark:border-white/25 bg-white/95 dark:bg-[#141416]/95 backdrop-blur-md shadow-2xl text-sm font-medium text-[#18181B] dark:text-[#FAFAFA] flex items-center gap-2.5"
          >
            <span
              className="w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 bg-[#F59E0B]/20 text-[#D97706] dark:text-[#F59E0B]"
              aria-hidden="true"
            >
              <Check className="w-3.5 h-3.5" />
            </span>
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
