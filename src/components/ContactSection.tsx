import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Info,
  Mail,
  MapPin,
  Send,
  Share2,
} from 'lucide-react';
import { getWhatsAppHref, SITE_CONFIG } from '../config/siteConfig';
import { ParallaxAccent, ScrollReveal, TiltCard } from './MotionPrimitives';
import { WhatsAppIcon } from './SocialIcons';

interface ContactSectionProps {
  onOpenShare: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

type SubmissionStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'sent' }
  | { state: 'backend_unconfigured' }
  | { state: 'error'; message: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ onOpenShare }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ state: 'idle' });
  const [draftCopied, setDraftCopied] = useState(false);

  const whatsappHref = getWhatsAppHref(
    SITE_CONFIG.whatsappNumber,
    SITE_CONFIG.whatsappGreeting
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a short subject for your inquiry.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter at least 10 characters in your message.';
    }
    return next;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status.state !== 'idle') {
      setStatus({ state: 'idle' });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!SITE_CONFIG.contactEndpoint) {
      // Honest state: never pretend a message was sent when no backend endpoint is configured
      setStatus({ state: 'backend_unconfigured' });
      return;
    }

    setStatus({ state: 'submitting' });
    try {
      const response = await fetch(SITE_CONFIG.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
      });
      if (!response.ok) {
        throw new Error('Failed to submit inquiry.');
      }
      setStatus({ state: 'sent' });
      setForm({ fullName: '', email: '', subject: '', message: '' });
    } catch {
      setStatus({
        state: 'error',
        message: 'Unable to send right now. Please try again or reach out directly.',
      });
    }
  };

  const handleCopyDraft = async () => {
    const draft = `Name: ${form.fullName}\nEmail: ${form.email}\nSubject: ${form.subject}\n\n${form.message}`;
    try {
      await navigator.clipboard?.writeText(draft);
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2500);
    } catch {
      setDraftCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-18 lg:px-8"
    >
      {/* Subtle Parallax Glow */}
      <ParallaxAccent
        speed={0.04}
        className="pointer-events-none absolute top-12 right-6 h-80 w-80 rounded-full blur-[130px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(139, 92, 246, 0.16) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 80%)',
          }}
        />
      </ParallaxAccent>

      <ScrollReveal>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold tracking-wide text-[#A78BFA]">
              Get In Touch
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-3 text-balance text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
            >
              Let&apos;s Build Something Great Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
              Have a project in mind? Let&apos;s discuss how we can turn your
              ideas into reality.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenShare}
            aria-label="Share portfolio"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#11111B]/85 px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-all duration-150 hover:border-[#8B5CF6]/55 hover:bg-[#161624] focus-visible:outline-2 focus-visible:outline-[#8B5CF6] cursor-pointer"
          >
            <Share2 className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <span>Share</span>
          </button>
        </div>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Direct Contact Details & Placeholders */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <ScrollReveal delayMs={60}>
            <TiltCard maxTiltDeg={4} className="p-6 sm:p-7">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                    Direct Contact Details
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {SITE_CONFIG.email && whatsappHref
                      ? 'Reach out directly via email or WhatsApp, or share your project details using the inquiry form.'
                      : 'Centralized contact details ready for direct email, WhatsApp, and location updates.'}
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#A78BFA]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold tracking-wide text-[#A1A1AA]">
                      Email
                    </p>
                    {SITE_CONFIG.email ? (
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="mt-1 block truncate text-sm font-semibold text-[#F8FAFC] hover:text-[#A78BFA] sm:text-base"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-[#F8FAFC]/80">
                        {SITE_CONFIG.emailPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 text-[#25D366]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold tracking-wide text-[#A1A1AA]">
                      WhatsApp
                    </p>
                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block truncate text-sm font-semibold text-[#F8FAFC] hover:text-[#25D366] sm:text-base"
                      >
                        {SITE_CONFIG.whatsappNumber}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-[#F8FAFC]/80">
                        {SITE_CONFIG.whatsappPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 border-t border-white/[0.08] pt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/25 bg-[#3B82F6]/10 text-[#60A5FA]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-semibold tracking-wide text-[#A1A1AA]">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F8FAFC]/85 sm:text-base">
                      {SITE_CONFIG.location ?? SITE_CONFIG.locationPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </ScrollReveal>
        </div>

        {/* Right Column: Glassmorphism Contact Form */}
        <div className="lg:col-span-7">
          <ScrollReveal delayMs={110}>
            <div className="animated-gradient-border rounded-2xl bg-[#11111B]/75 p-6 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.4)] sm:p-8">
              <form
                noValidate
                onSubmit={handleSubmit}
                className="relative z-10 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-display mb-2 block text-sm font-semibold text-[#F8FAFC]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={(e) =>
                        handleFieldChange('fullName', e.target.value)
                      }
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'contact-name-error' : undefined
                      }
                      className={`w-full rounded-xl border bg-[#08080D]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A1A1AA]/55 outline-none transition-all duration-200 focus:ring-2 ${
                        errors.fullName
                          ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/20'
                          : 'border-white/[0.1] focus:border-[#8B5CF6] focus:ring-[#8B5CF6]/25 focus:shadow-[0_0_24px_rgba(139,92,246,0.18)]'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-display mb-2 block text-sm font-semibold text-[#F8FAFC]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) =>
                        handleFieldChange('email', e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className={`w-full rounded-xl border bg-[#08080D]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A1A1AA]/55 outline-none transition-all duration-200 focus:ring-2 ${
                        errors.email
                          ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/20'
                          : 'border-white/[0.1] focus:border-[#3B82F6] focus:ring-[#3B82F6]/25 focus:shadow-[0_0_24px_rgba(59,130,246,0.18)]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-display mb-2 block text-sm font-semibold text-[#F8FAFC]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project inquiry, website redesign, or collaboration"
                    value={form.subject}
                    onChange={(e) =>
                      handleFieldChange('subject', e.target.value)
                    }
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className={`w-full rounded-xl border bg-[#08080D]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A1A1AA]/55 outline-none transition-all duration-200 focus:ring-2 ${
                      errors.subject
                        ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/20'
                        : 'border-white/[0.1] focus:border-[#8B5CF6] focus:ring-[#8B5CF6]/25 focus:shadow-[0_0_24px_rgba(139,92,246,0.18)]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-display mb-2 block text-sm font-semibold text-[#F8FAFC]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me a little about your goals, timeline, and what you are looking to build..."
                    value={form.message}
                    onChange={(e) =>
                      handleFieldChange('message', e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'contact-message-error' : undefined
                    }
                    className={`w-full resize-y rounded-xl border bg-[#08080D]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A1A1AA]/55 outline-none transition-all duration-200 focus:ring-2 ${
                      errors.message
                        ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/20'
                        : 'border-white/[0.1] focus:border-[#3B82F6] focus:ring-[#3B82F6]/25 focus:shadow-[0_0_24px_rgba(59,130,246,0.18)]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-300"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Honest Backend Integration State / Feedback */}
                {status.state === 'backend_unconfigured' && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 p-4 text-sm text-[#F8FAFC]"
                  >
                    <div className="flex items-start gap-3">
                      <Info
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#A78BFA]"
                        aria-hidden="true"
                      />
                      <div className="space-y-2.5">
                        <p className="font-medium leading-relaxed text-[#F8FAFC]">
                          Your details passed validation, and the form is ready
                          for backend delivery once a submission endpoint is
                          configured in{' '}
                          <span className="text-[#A78BFA]">siteConfig</span>.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/[0.15] bg-[#08080D]/70 px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:border-[#8B5CF6]/55 cursor-pointer"
                          >
                            {draftCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                                <span>Message Draft Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                                <span>Copy Message Draft</span>
                              </>
                            )}
                          </button>

                          {SITE_CONFIG.email && (
                            <a
                              href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                                form.subject
                              )}&body=${encodeURIComponent(form.message)}`}
                              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#8B5CF6]/20 px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#8B5CF6]/30"
                            >
                              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Open in Email App</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {status.state === 'sent' && (
                  <div
                    role="status"
                    className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                  >
                    Thank you! Your inquiry has been sent.
                  </div>
                )}

                {status.state === 'error' && (
                  <div
                    role="alert"
                    className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    {status.message}
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status.state === 'submitting'}
                    className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm sm:text-base font-semibold text-[#F8FAFC] shadow-[0_8px_30px_rgba(139,92,246,0.34)] transition-all duration-150 hover:brightness-110 hover:shadow-[0_10px_38px_rgba(139,92,246,0.5)] active:scale-[0.99] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6] sm:w-auto cursor-pointer"
                  >
                    <Send
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span>
                      {status.state === 'submitting'
                        ? 'Sending...'
                        : 'Send Message'}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
