/**
 * @module views/auth/RegisterView.tsx
 * Authentication view component (RegisterView) with live OTP send & registration.
 */
import { Smartphone, KeyRound, User, Mail, CheckCircle2, ArrowLeft } from 'lucide-react';
import type { useAuthController } from '../../controllers/useAuthController';
import { BrandMark } from '../components/BrandMark';
import { ThemeToggle } from '../components/ThemeToggle';

interface RegisterViewProps {
  auth: ReturnType<typeof useAuthController>;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackToLogin: () => void;
}

export function RegisterView({ auth, isDark, onToggleTheme, onBackToLogin }: RegisterViewProps) {
  if (auth.regSuccess) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center dark:bg-[#0b0f1a] dark:text-white">
        <div className="fixed top-4 right-4">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
        <div className="w-full max-w-sm space-y-5 rounded-3xl border border-black/10 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-[#111827]">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#5f03ff]" />
          <h1 className="text-2xl font-bold">Registration Successful</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your INFLIQ account is ready. You can now sign in and explore your feed.
          </p>
          <button
            type="button"
            onClick={() => {
              auth.setRegSuccess(false);
              onBackToLogin();
            }}
            className="h-12 w-full rounded-xl bg-[#5f03ff] font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
          >
            Continue to Sign in
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-10 dark:bg-[#0b0f1a] dark:text-white">
      <div className="fixed top-4 left-4">
        <button
          type="button"
          onClick={onBackToLogin}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-800 dark:bg-[#1e293b] dark:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      </div>
      <div className="fixed top-4 right-4">
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>

      <div className="w-full max-w-[380px] space-y-6">
        <div className="text-center">
          <BrandMark variant="login-badge" isDark={isDark} />
          <h1 className="mt-5 text-2xl font-bold">Registration Page</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Create your INFLIQ account in seconds
          </p>
        </div>

        <form onSubmit={auth.handleRegisterSubmit} className="space-y-3.5">
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <User className="h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={auth.regName}
              onChange={(e) => auth.setRegName(e.target.value)}
              placeholder="Full Name"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <div className="flex h-[54px] items-center gap-2 rounded-[15px] border border-slate-300 bg-white pl-4 pr-2 dark:border-slate-700 dark:bg-[#111827]">
            <Smartphone className="h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="tel"
              value={auth.regMobile}
              onChange={(e) => auth.setRegMobile(e.target.value)}
              placeholder="Mobile Number"
              className="w-full bg-transparent text-sm outline-none"
            />
            <button
              type="button"
              disabled={auth.isSendingOtp}
              onClick={auth.handleSendRegisterOtp}
              className="shrink-0 rounded-lg bg-[#5f03ff]/10 px-3 py-1.5 text-xs font-semibold text-[#5f03ff] hover:bg-[#5f03ff]/20 disabled:opacity-50 dark:bg-[#5f03ff]/20 dark:text-[#b78aff] cursor-pointer"
            >
              {auth.isSendingOtp ? 'Sending...' : auth.otpSent ? 'Resend OTP' : 'Send OTP'}
            </button>
          </div>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <KeyRound className="h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={auth.regOtp}
              onChange={(e) => auth.setRegOtp(e.target.value)}
              placeholder="OTP (e.g. 123456)"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <Mail className="h-5 w-5 text-slate-400" />
            <input
              type="email"
              value={auth.regEmail}
              onChange={(e) => auth.setRegEmail(e.target.value)}
              placeholder="Email (optional)"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <User className="h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={auth.regUsername}
              onChange={(e) => auth.setRegUsername(e.target.value)}
              placeholder="Username"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <KeyRound className="h-5 w-5 text-slate-400" />
            <input
              type="password"
              value={auth.regPassword}
              onChange={(e) => auth.setRegPassword(e.target.value)}
              placeholder="Password"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <KeyRound className="h-5 w-5 text-slate-400" />
            <input
              type="password"
              value={auth.regConfirm}
              onChange={(e) => auth.setRegConfirm(e.target.value)}
              placeholder="Confirm Password"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={auth.isRegistering}
            className="h-[54px] w-full rounded-[10px] bg-[#5f03ff] font-semibold text-white hover:bg-[#4900cc] disabled:opacity-60 cursor-pointer"
          >
            {auth.isRegistering ? 'Creating account...' : 'Register'}
          </button>
        </form>
      </div>
    </main>
  );
}
