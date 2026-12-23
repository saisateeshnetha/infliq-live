/**
 * @module views/auth/SplashView.tsx
 * Authentication view component (SplashView).
 */
import logoQ from '../../assets/logo-q.svg';
import logoSpark from '../../assets/logo-spark.svg';

interface SplashViewProps {
  onContinue: () => void;
}

export function SplashView({ onContinue }: SplashViewProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 dark:bg-[#0b0f1a]">
      <button
        type="button"
        onClick={onContinue}
        className="group flex flex-col items-center gap-6 cursor-pointer"
      >
        <div
          className="relative flex h-24 w-24 items-center justify-center rounded-[30px] shadow-xl shadow-[#5f03ff]/30 transition group-hover:scale-105"
          style={{
            backgroundImage: 'linear-gradient(127deg, rgb(19, 25, 125) -31%, rgb(93, 37, 180) 87%)',
          }}
        >
          <img src={logoQ} alt="INFLIQ" className="h-11 w-11 -translate-x-0.5 translate-y-1" />
          <img src={logoSpark} alt="" className="absolute top-3.5 right-3.5 h-6 w-6" />
        </div>
        <span className="text-xs font-medium text-slate-400">Tap to enter INFLIQ</span>
      </button>
    </main>
  );
}
