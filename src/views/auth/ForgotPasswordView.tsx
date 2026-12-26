/**
 * @module views/auth/ForgotPasswordView.tsx
 * Authentication view component (ForgotPasswordView) with forgot-password code request and reset.
 */
import { Mail, KeyRound, CheckCircle2, ArrowLeft } from 'lucide-react';
import type { useAuthController } from '../../controllers/useAuthController';
import { BrandMark } from '../components/BrandMark';
import { ThemeToggle } from '../components/ThemeToggle';

interface ForgotPasswordViewProps {
  auth: ReturnType<typeof useAuthController>;
  isDark: boolean;
  onToggleTheme: () => void;
  onBackToLogin: () => void;
}

export function ForgotPasswordView({
  auth,
  isDark,
  onToggleTheme,
  onBackToLogin,
}: ForgotPasswordViewProps) {
  if (auth.resetSuccess) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center dark:bg-[#0b0f1a] dark:text-white">
        <div className="fixed top-4 right-4">
          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
        </div>
        <div className="w-full max-w-sm space-y-5 rounded-3xl border border-black/10 bg-white p-8 shadow-lg dark:border-white/10 dark:bg-[#111827]">
          <CheckCircle2 className="mx-auto h-14 w-14 text-[#5f03ff]" />
          <h1 className="text-2xl font-bold">Password Reset</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Your password has been updated. Sign in with your new credentials.
          </p>
          <button
            type="button"
            onClick={() => {
              auth.setResetSuccess(false);
              onBackToLogin();
            }}
            className="h-12 w-full rounded-xl bg-[#5f03ff] font-semibold text-white hover:bg-[#4900cc] cursor-pointer"
          >
            Back to Sign in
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
          <h1 className="mt-5 text-2xl font-bold">Reset password</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Request a verification code and choose a new password
          </p>
        </div>

        <form onSubmit={auth.handleResetSubmit} className="space-y-3.5">
          <div className="flex h-[54px] items-center gap-2 rounded-[15px] border border-slate-300 bg-white pl-4 pr-2 dark:border-slate-700 dark:bg-[#111827]">
            <Mail className="h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="text"
              value={auth.resetTarget}
              onChange={(e) => auth.setResetTarget(e.target.value)}
              placeholder="Email or Mobile"
              className="w-full bg-transparent text-sm outline-none"
            />
            <button
              type="button"
              disabled={auth.isSendingResetCode}
              onClick={auth.handleSendResetCode}
              className="shrink-0 rounded-lg bg-[#5f03ff]/10 px-3 py-1.5 text-xs font-semibold text-[#5f03ff] hover:bg-[#5f03ff]/20 disabled:opacity-50 dark:bg-[#5f03ff]/20 dark:text-[#b78aff] cursor-pointer"
            >
              {auth.isSendingResetCode ? 'Sending...' : auth.resetCodeSent ? 'Resend' : 'Send Code'}
            </button>
          </div>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <Mail className="h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={auth.resetCode}
              onChange={(e) => auth.setResetCode(e.target.value)}
              placeholder="Enter Code"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <KeyRound className="h-5 w-5 text-slate-400" />
            <input
              type="password"
              value={auth.resetPassword}
              onChange={(e) => auth.setResetPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <label className="flex h-[54px] items-center gap-3 rounded-[15px] border border-slate-300 bg-white px-4 dark:border-slate-700 dark:bg-[#111827]">
            <KeyRound className="h-5 w-5 text-slate-400" />
            <input
              type="password"
              value={auth.resetConfirm}
              onChange={(e) => auth.setResetConfirm(e.target.value)}
              placeholder="Confirm password"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={auth.isResetting}
            className="h-[54px] w-full rounded-[10px] bg-[#5f03ff] font-semibold text-white hover:bg-[#4900cc] disabled:opacity-60 cursor-pointer"
          >
            {auth.isResetting ? 'Updating...' : 'Reset'}
          </button>
        </form>
      </div>
    </main>
  );
}
