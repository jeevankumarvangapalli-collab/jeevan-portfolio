import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  CONTACT_CHANNELS,
  PROJECT_TYPES,
  SITE_META,
} from '../data/portfolioData';
import { getContactEndpoint, submitEnquiry } from '../utils/contactService';
import { MagneticButton } from './ui/MagneticButton';
import { ParticlesField } from './ui/ParticlesField';
import { TechIcon3D } from './ui/TechIcon3D';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const SERVICE_TO_PROJECT_TYPE = {
  'Website Development': 'Website Development',
  'React Web Applications': 'React Application',
  'React Development': 'React Application',
  'Python Development': 'Python Development',
  'Generative AI Integration': 'Generative AI',
  'Landing Page Design': 'Website Development',
  'UI/UX Design': 'UI/UX Design',
  'Digital Marketing': 'Digital Marketing',
  'Website Maintenance': 'Other',
};

const isSafeHref = (url) =>
  typeof url === 'string' && /^(https?:\/\/|mailto:)/i.test(url.trim());

/**
 * Resolves a CONTACT_CHANNELS entry into a real navigable link.
 * - WhatsApp builds https://wa.me/<digits> from phoneNumber (or uses url).
 * - Email builds mailto:<email> from email (or uses url).
 * - GitHub / LinkedIn use https:// url and open in a new tab.
 */
function resolveChannelLink(channel) {
  if (!channel) return null;

  if (channel.id === 'whatsapp' && typeof channel.phoneNumber === 'string') {
    const digits = channel.phoneNumber.replace(/\D/g, '');
    if (digits.length >= 7) {
      return {
        href: `https://wa.me/${digits}`,
        display: channel.displayValue || channel.phoneNumber.trim(),
        isExternal: true,
      };
    }
  }

  if (channel.id === 'email' && typeof channel.email === 'string') {
    const addr = channel.email.trim();
    if (EMAIL_PATTERN.test(addr)) {
      return {
        href: `mailto:${addr}`,
        display: channel.displayValue || addr,
        isExternal: false,
      };
    }
  }

  if (isSafeHref(channel.url)) {
    const href = channel.url.trim();
    const isExternal = /^https?:\/\//i.test(href);
    return {
      href,
      display:
        channel.displayValue ||
        href.replace(/^https?:\/\//i, '').replace(/^mailto:/i, ''),
      isExternal,
    };
  }

  return null;
}

async function copyTextSafe(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}

/**
 * Subtle floating 3D translucent geometric glass prisms behind the Contact stage.
 */
function ContactFloatingGeometry() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Rotating orbital wireframe rings */}
      <div className="absolute left-1/2 top-14 h-[680px] w-[680px] -translate-x-1/2 opacity-22">
        <svg viewBox="0 0 600 600" className="h-full w-full" fill="none">
          <g className={prefersReducedMotion ? '' : 'animate-orbit-slow'} style={{ transformOrigin: '300px 300px' }}>
            <circle cx="300" cy="300" r="245" stroke="rgba(139,92,246,0.36)" strokeWidth="1" strokeDasharray="6 10" />
            <circle cx="545" cy="300" r="4" fill="#A78BFA" />
          </g>
          <g className={prefersReducedMotion ? '' : 'animate-orbit-reverse'} style={{ transformOrigin: '300px 300px' }}>
            <ellipse cx="300" cy="300" rx="280" ry="120" transform="rotate(-22 300 300)" stroke="rgba(59,130,246,0.32)" strokeWidth="1" />
            <circle cx="56" cy="216" r="3.5" fill="#60A5FA" />
          </g>
        </svg>
      </div>

      {/* Floating 3D smoked-glass cube (left edge, desktop) */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [-8, 8, -8], rotate: [12, 18, 12] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-[4%] top-44 hidden h-24 w-24 rounded-3xl border border-[#8B5CF6]/25 bg-gradient-to-br from-[#8B5CF6]/18 via-[#0B0D18]/40 to-transparent shadow-[0_20px_50px_-15px_rgba(139,92,246,0.35)] backdrop-blur-sm xl:block"
      />

      {/* Floating 3D electric-blue prism (right edge, desktop) */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [9, -9, 9], rotate: [-14, -8, -14] }}
        transition={{ duration: 9.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute bottom-36 right-[4%] hidden h-20 w-20 rounded-2xl border border-[#3B82F6]/30 bg-gradient-to-br from-[#3B82F6]/20 via-[#080C1B]/45 to-transparent shadow-[0_20px_50px_-15px_rgba(59,130,246,0.38)] backdrop-blur-sm xl:block"
      />
    </div>
  );
}

export function Contact({ preselectedService, projectContext, onClearContext }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    budget: BUDGET_OPTIONS[0],
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitOutcome, setSubmitOutcome] = useState(null); // { status: 'sent'|'unconfigured'|'error', message, payload }
  const [formAlert, setFormAlert] = useState(null);
  const [draftCopied, setDraftCopied] = useState(false);
  const [openHintId, setOpenHintId] = useState(null);
  const inFlightRef = useRef(false);

  const hasBackend = Boolean(getContactEndpoint());

  const emailChannel = CONTACT_CHANNELS.find((channel) => channel.id === 'email');
  const resolvedEmail = resolveChannelLink(emailChannel);
  const configuredEmail =
    resolvedEmail?.href?.startsWith('mailto:')
      ? resolvedEmail.href.replace(/^mailto:/i, '')
      : null;

  useEffect(() => {
    if (preselectedService) {
      const mappedType = SERVICE_TO_PROJECT_TYPE[preselectedService] || 'Other';
      setFormData((prev) => ({
        ...prev,
        projectType: mappedType,
      }));
      setSubmitOutcome(null);
      setFormAlert(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (projectContext) {
      setFormData((prev) => ({
        ...prev,
        description: prev.description.trim()
          ? prev.description
          : `Hi Jeevan, I'd like to discuss a project similar to ${projectContext}. `,
      }));
      setSubmitOutcome(null);
      setFormAlert(null);
    }
  }, [projectContext]);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    } else if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name should be at least 2 characters.';
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!PROJECT_TYPES.includes(values.projectType)) {
      nextErrors.projectType = 'Please choose a project type.';
    }

    if (!values.description.trim()) {
      nextErrors.description = 'Please describe your project idea or requirements.';
    } else if (values.description.trim().length < 15) {
      nextErrors.description = 'Please write at least 15 characters so there is enough context.';
    }

    return nextErrors;
  };

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (formAlert) {
      setFormAlert(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Prevent duplicate submissions during async processing
    if (isSubmitting || inFlightRef.current) return;

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormAlert({
        type: 'error',
        text: 'Please review the highlighted fields before sending your enquiry.',
      });
      return;
    }

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      projectType: formData.projectType,
      budget: formData.budget,
      description: formData.description.trim(),
    };

    setErrors({});
    setFormAlert(null);
    setDraftCopied(false);
    setIsSubmitting(true);
    inFlightRef.current = true;

    try {
      // Brief minimum visual tick so loading feedback feels responsive
      const [result] = await Promise.all([
        submitEnquiry(payload),
        new Promise((resolve) => window.setTimeout(resolve, 420)),
      ]);

      if (result.status === 'sent') {
        setSubmitOutcome({ status: 'sent', message: result.message, payload });
        setFormData({
          fullName: '',
          email: '',
          projectType: PROJECT_TYPES[0],
          budget: BUDGET_OPTIONS[0],
          description: '',
        });
        if (onClearContext) onClearContext();
      } else if (result.status === 'unconfigured') {
        setSubmitOutcome({ status: 'unconfigured', message: result.message, payload });
      } else {
        setFormAlert({ type: 'error', text: result.message });
      }
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  };

  const buildFormattedText = (payload) =>
    [
      `Full Name: ${payload.fullName}`,
      `Email Address: ${payload.email}`,
      `Project Type: ${payload.projectType}`,
      `Estimated Budget: ${payload.budget}`,
      '',
      'Project Description:',
      payload.description,
    ].join('\n');

  const handleCopyDraft = async () => {
    if (!submitOutcome?.payload) return;
    try {
      await copyTextSafe(buildFormattedText(submitOutcome.payload));
      setDraftCopied(true);
      window.setTimeout(() => setDraftCopied(false), 2400);
    } catch {
      setDraftCopied(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      projectType: PROJECT_TYPES[0],
      budget: BUDGET_OPTIONS[0],
      description: '',
    });
    setErrors({});
    setSubmitOutcome(null);
    setFormAlert(null);
    setDraftCopied(false);
    if (onClearContext) onClearContext();
  };

  const mailtoHref =
    configuredEmail && submitOutcome?.payload
      ? `mailto:${configuredEmail}?subject=${encodeURIComponent(
          `Project Enquiry: ${submitOutcome.payload.projectType} — ${submitOutcome.payload.fullName}`
        )}&body=${encodeURIComponent(buildFormattedText(submitOutcome.payload))}`
      : null;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#030307] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle animated particles field */}
      <div className="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">
        <ParticlesField />
      </div>

      {/* Atmospheric purple & electric-blue gradient lighting */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px]"
        style={{
          background:
            'radial-gradient(ellipse 48% 52% at 18% 18%, rgba(139,92,246,0.18), transparent 70%), radial-gradient(ellipse 48% 50% at 84% 24%, rgba(59,130,246,0.14), transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[440px]"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 22% 92%, rgba(139,92,246,0.16), transparent 70%), radial-gradient(ellipse 46% 52% at 82% 85%, rgba(59,130,246,0.14), transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle 3D floating geometric prisms + orbital rings */}
      <ContactFloatingGeometry />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Headline Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C4B5FD]">
              <span className="h-px w-6 bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" aria-hidden="true" />
              Contact &amp; Client Enquiry
            </div>
            <h2 className="font-editorial text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F5F5FA]">
              LET&apos;S BUILD SOMETHING{' '}
              <span className="text-accent-gradient">EXTRAORDINARY.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#A8AAC2] sm:text-lg">
              Have an idea, business requirement or exciting project? Let&apos;s turn it into reality.
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[#60A5FA]/35 bg-[#0D1426]/80 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#DBEAFE] backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#60A5FA] animate-subtle-pulse" aria-hidden="true" />
            Available for freelance projects
          </span>
        </motion.div>

        {/* Main Glass Portal Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left: Social & Contact Link Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel hairline-top rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[#F5F5FA]">
                  Connect Directly
                </h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9A9DB8]">
                  {SITE_META.shortMark}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A2A5C0]">
                Reach out directly on GitHub, LinkedIn, WhatsApp, or Email.
              </p>

              <div className="mt-5 space-y-3">
                {CONTACT_CHANNELS.map((channel) => {
                  const resolved = resolveChannelLink(channel);
                  const hintOpen = openHintId === channel.id;

                  if (resolved) {
                    return (
                      <a
                        key={channel.id}
                        href={resolved.href}
                        target={resolved.isExternal ? '_blank' : undefined}
                        rel={resolved.isExternal ? 'noopener noreferrer' : undefined}
                        aria-label={`${channel.label}: ${resolved.display}`}
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.09] bg-[#0B0D17]/90 p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8B5CF6]/55 hover:bg-[#121526] hover:shadow-[0_14px_34px_-16px_rgba(139,92,246,0.45)]"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <TechIcon3D
                            name={channel.icon}
                            accent={channel.accent}
                            size="sm"
                            animateOnScroll={false}
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-white">{channel.label}</p>
                            <p className="truncate font-mono text-[11.5px] text-[#A8AAC2] transition group-hover:text-[#E0D4FF]">
                              {resolved.display}
                            </p>
                          </div>
                        </div>
                        {channel.id === 'email' ? (
                          <Mail className="h-4 w-4 shrink-0 text-[#60A5FA] transition group-hover:translate-x-0.5" aria-hidden="true" />
                        ) : (
                          <ExternalLink className="h-4 w-4 shrink-0 text-[#A78BFA] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        )}
                      </a>
                    );
                  }

                  return (
                    <div
                      key={channel.id}
                      className="rounded-2xl border border-white/[0.08] bg-[#0A0C16]/90 p-3.5 transition hover:border-white/[0.16]"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3.5">
                          <TechIcon3D
                            name={channel.icon}
                            accent={channel.accent}
                            size="sm"
                            animateOnScroll={false}
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold text-[#F5F5FA]">
                                {channel.label}
                              </span>
                              <span className="rounded border border-amber-400/25 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-amber-200">
                                Placeholder
                              </span>
                            </div>
                            <p className="mt-0.5 truncate font-mono text-[11px] text-[#9295B0]">
                              {channel.placeholderText}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setOpenHintId(hintOpen ? null : channel.id)}
                          aria-expanded={hintOpen}
                          aria-label={`Show setup note for ${channel.label}`}
                          className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 font-mono text-[10px] text-[#CBD0E6] transition hover:border-[#8B5CF6]/50 hover:text-white"
                        >
                          <SlidersHorizontal className="h-3 w-3" aria-hidden="true" />
                          Setup
                        </button>
                      </div>

                      {hintOpen ? (
                        <p className="mt-2.5 border-t border-white/[0.06] pt-2 font-mono text-[10.5px] leading-relaxed text-[#9A9DB8]">
                          {channel.configNote}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Honest Backend Status Card */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#3B82F6]/25 bg-[#3B82F6]/[0.07] p-4 backdrop-blur-md">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-[#C2CDE6]">
                {hasBackend
                  ? 'A backend endpoint is configured via VITE_CONTACT_ENDPOINT. Enquiries will be confirmed only after server response.'
                  : 'No backend endpoint is configured yet (set VITE_CONTACT_ENDPOINT in .env to enable live delivery). Until then, valid enquiries are prepared for copying without faking delivery.'}
              </p>
            </div>
          </motion.div>

          {/* Right: Glassmorphism Client Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel hairline-top rounded-3xl p-6 shadow-[0_28px_80px_-28px_rgba(0,0,0,0.9)] sm:p-8">
              <AnimatePresence mode="wait">
                {submitOutcome ? (
                  <motion.div
                    key={submitOutcome.status}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28 }}
                    className="space-y-5"
                    role="status"
                    aria-live="polite"
                  >
                    {submitOutcome.status === 'sent' ? (
                      <div className="flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                        <div>
                          <h3 className="text-base font-semibold text-white">
                            Enquiry delivered
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-emerald-100/90">
                            {submitOutcome.message}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-3 rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 p-4">
                        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#D4C7FF]" aria-hidden="true" />
                        <div>
                          <h3 className="text-base font-semibold text-white">
                            Validated — not delivered yet
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#D8D5EC]">
                            {submitOutcome.message}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="rounded-2xl border border-white/[0.08] bg-[#06070D]/95 p-4 font-mono text-xs leading-relaxed text-[#CBD0E6]">
                      <p>
                        <span className="text-[#8588A2]">Full Name:</span> {submitOutcome.payload.fullName}
                      </p>
                      <p className="mt-1">
                        <span className="text-[#8588A2]">Email Address:</span> {submitOutcome.payload.email}
                      </p>
                      <p className="mt-1">
                        <span className="text-[#8588A2]">Project Type:</span> {submitOutcome.payload.projectType}
                      </p>
                      <p className="mt-1">
                        <span className="text-[#8588A2]">Estimated Budget:</span> {submitOutcome.payload.budget}
                      </p>
                      <p className="mt-3 whitespace-pre-wrap border-t border-white/[0.07] pt-3 text-[#E4E7F5]">
                        {submitOutcome.payload.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <MagneticButton
                        type="button"
                        onClick={handleCopyDraft}
                        strength={0.18}
                        className="hover-sheen inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
                      >
                        {draftCopied ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            Copied Enquiry
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            Copy Formatted Enquiry
                          </>
                        )}
                      </MagneticButton>

                      {mailtoHref ? (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-[#F5F5FA] transition hover:border-[#8B5CF6]/55 hover:bg-white/[0.08]"
                        >
                          <Mail className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />
                          Open Email Draft
                        </a>
                      ) : null}

                      {submitOutcome.status !== 'sent' ? (
                        <button
                          type="button"
                          onClick={() => setSubmitOutcome(null)}
                          className="px-3 py-2 text-xs font-medium text-[#A4A7BE] transition hover:text-white"
                        >
                          Edit Enquiry
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={handleReset}
                        className="ml-auto px-3 py-2 text-xs font-medium text-[#8588A2] transition hover:text-white"
                      >
                        {submitOutcome.status === 'sent' ? 'Send Another' : 'Clear Form'}
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="enquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-busy={isSubmitting}
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#F5F5FA]">
                        Client Enquiry Form
                      </h3>
                      {preselectedService ? (
                        <span className="rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3 py-1 font-mono text-[10.5px] text-[#DDD6FE]">
                          From: {preselectedService}
                        </span>
                      ) : null}
                    </div>

                    {formAlert?.type === 'error' ? (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/12 px-4 py-3 text-sm text-rose-200"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                        <span>{formAlert.text}</span>
                      </div>
                    ) : null}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="mb-2 block text-xs font-medium text-[#CFD2E4]"
                        >
                          Full Name <span className="text-[#A78BFA]">*</span>
                        </label>
                        <input
                          id="contact-full-name"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          disabled={isSubmitting}
                          value={formData.fullName}
                          onChange={handleChange('fullName')}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'contact-full-name-error' : undefined}
                          className={`w-full rounded-xl border bg-[#06070D]/90 px-4 py-3 text-sm text-[#F5F5FA] placeholder-[#5F627D] transition focus:outline-none disabled:opacity-60 ${
                            errors.fullName
                              ? 'border-rose-500/65 focus:border-rose-400'
                              : 'border-white/[0.1] focus:border-[#8B5CF6]/75'
                          }`}
                        />
                        {errors.fullName ? (
                          <p id="contact-full-name-error" className="mt-1.5 text-xs text-rose-300">
                            {errors.fullName}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-xs font-medium text-[#CFD2E4]"
                        >
                          Email Address <span className="text-[#A78BFA]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          disabled={isSubmitting}
                          value={formData.email}
                          onChange={handleChange('email')}
                          placeholder="you@domain.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                          className={`w-full rounded-xl border bg-[#06070D]/90 px-4 py-3 text-sm text-[#F5F5FA] placeholder-[#5F627D] transition focus:outline-none disabled:opacity-60 ${
                            errors.email
                              ? 'border-rose-500/65 focus:border-rose-400'
                              : 'border-white/[0.1] focus:border-[#8B5CF6]/75'
                          }`}
                        />
                        {errors.email ? (
                          <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-project-type"
                          className="mb-2 block text-xs font-medium text-[#CFD2E4]"
                        >
                          Project Type <span className="text-[#A78BFA]">*</span>
                        </label>
                        <select
                          id="contact-project-type"
                          name="projectType"
                          disabled={isSubmitting}
                          value={formData.projectType}
                          onChange={handleChange('projectType')}
                          aria-invalid={Boolean(errors.projectType)}
                          aria-describedby={errors.projectType ? 'contact-project-type-error' : undefined}
                          className="w-full rounded-xl border border-white/[0.1] bg-[#06070D]/90 px-4 py-3 text-sm text-[#F5F5FA] transition focus:border-[#8B5CF6]/75 focus:outline-none disabled:opacity-60"
                        >
                          {PROJECT_TYPES.map((type) => (
                            <option key={type} value={type} className="bg-[#0B0D16] text-[#F5F5FA]">
                              {type}
                            </option>
                          ))}
                        </select>
                        {errors.projectType ? (
                          <p id="contact-project-type-error" className="mt-1.5 text-xs text-rose-300">
                            {errors.projectType}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-budget"
                          className="mb-2 block text-xs font-medium text-[#CFD2E4]"
                        >
                          Estimated Budget
                        </label>
                        <select
                          id="contact-budget"
                          name="budget"
                          disabled={isSubmitting}
                          value={formData.budget}
                          onChange={handleChange('budget')}
                          className="w-full rounded-xl border border-white/[0.1] bg-[#06070D]/90 px-4 py-3 text-sm text-[#F5F5FA] transition focus:border-[#8B5CF6]/75 focus:outline-none disabled:opacity-60"
                        >
                          {BUDGET_OPTIONS.map((option) => (
                            <option key={option} value={option} className="bg-[#0B0D16] text-[#F5F5FA]">
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <label
                          htmlFor="contact-description"
                          className="text-xs font-medium text-[#CFD2E4]"
                        >
                          Project Description <span className="text-[#A78BFA]">*</span>
                        </label>
                        <span className="font-mono text-[10.5px] text-[#7D809B]">
                          {formData.description.trim().length} chars
                        </span>
                      </div>
                      <textarea
                        id="contact-description"
                        name="description"
                        rows={5}
                        disabled={isSubmitting}
                        value={formData.description}
                        onChange={handleChange('description')}
                        placeholder="Describe your idea, goals, timeline, and key requirements..."
                        aria-invalid={Boolean(errors.description)}
                        aria-describedby={errors.description ? 'contact-description-error' : undefined}
                        className={`w-full resize-y rounded-xl border bg-[#06070D]/90 px-4 py-3 text-sm leading-relaxed text-[#F5F5FA] placeholder-[#5F627D] transition focus:outline-none disabled:opacity-60 ${
                          errors.description
                            ? 'border-rose-500/65 focus:border-rose-400'
                            : 'border-white/[0.1] focus:border-[#8B5CF6]/75'
                        }`}
                      />
                      {errors.description ? (
                        <p id="contact-description-error" className="mt-1.5 text-xs text-rose-300">
                          {errors.description}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <MagneticButton
                        type="submit"
                        disabled={isSubmitting}
                        strength={0.2}
                        className="hover-sheen inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#3B82F6] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(139,92,246,0.65)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Sending Enquiry…
                          </>
                        ) : (
                          <>
                            Send Enquiry
                            <Send className="h-4 w-4" aria-hidden="true" />
                          </>
                        )}
                      </MagneticButton>

                      <span className="text-[11.5px] text-[#8386A0]">
                        {hasBackend
                          ? 'Submits to configured backend'
                          : 'Validates locally · no delivery claimed yet'}
                      </span>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
