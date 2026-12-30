import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { SITE_META } from '../../data/portfolioData';
import { MagneticButton } from '../ui/MagneticButton';

export function AdminLogin({
  onSignIn,
  authError,
  isConfigured,
  configError,
  onBackToPortfolio,
}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting || !isConfigured) return;

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setLocalError('Please enter both your admin email and password.');
      return;
    }

    setLocalError(null);
    setSubmitting(true);
    try {
      await onSignIn(cleanEmail, password);
    } finally {
      setSubmitting(false);
    }
  };

  const displayError = localError || authError;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#030306] px-5 py-12 text-[#F5F5FA]">
      {/* Ambient lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 46% at 24% 24%, rgba(139,92,246,0.18), transparent 68%), radial-gradient(ellipse 46% 42% at 78% 76%, rgba(59,130,246,0.16), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black,transparent)]"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="glass-panel hairline-top relative z-10 w-full max-w-md rounded-3xl p-7 shadow-[0_32px_90px_-24px_rgba(0,0,0,0.95)] sm:p-9"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 min-w-[44px] items-center justify-center rounded-xl border border-white/[0.16] bg-[#0C0D18] px-2 font-editorial text-xs font-bold">
              <span className="text-accent-gradient">{SITE_META.shortMark}</span>
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-white">Admin Portal</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9A9DB8]">
                Protected Route
              </p>
            </div>
          </div>

          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#C4B5FD]">
            <Lock className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>

        <h1 className="mt-7 font-editorial text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Private <span className="text-accent-gradient">Access.</span>
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#A2A5C0]">
          Sign in with your designated administrator account to manage client enquiries.
        </p>

        {!isConfigured ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs leading-relaxed text-amber-100"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <span>{configError}</span>
          </div>
        ) : null}

        {displayError ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/12 p-3.5 text-xs leading-relaxed text-rose-100"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
            <span>{displayError}</span>
          </div>
        ) : null}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-xs font-medium text-[#CFD2E4]">
              Admin Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="email"
              disabled={submitting || !isConfigured}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setLocalError(null);
              }}
              placeholder="admin@domain.com"
              className="w-full rounded-xl border border-white/[0.12] bg-[#06070D]/90 px-4 py-3 text-sm text-white placeholder-[#5F627D] transition focus:border-[#8B5CF6]/75 focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-xs font-medium text-[#CFD2E4]">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                disabled={submitting || !isConfigured}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLocalError(null);
                }}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-white/[0.12] bg-[#06070D]/90 px-4 py-3 pr-11 text-sm text-white placeholder-[#5F627D] transition focus:border-[#8B5CF6]/75 focus:outline-none disabled:opacity-60"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#8E91AC] transition hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <MagneticButton
            type="submit"
            disabled={submitting || !isConfigured}
            strength={0.18}
            className="hover-sheen mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] via-[#7C3AED] to-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(139,92,246,0.65)] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Verifying Access…
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Sign In to Dashboard
              </>
            )}
          </MagneticButton>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-5">
          <button
            type="button"
            onClick={onBackToPortfolio}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A4A7BE] transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </button>
          <span className="font-mono text-[10px] text-[#7D809B]">RLS Protected</span>
        </div>
      </motion.div>
    </div>
  );
}
