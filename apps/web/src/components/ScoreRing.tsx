type ScoreRingProps = {
  label: string;
  score: number;
  accent: string;
};

export function ScoreRing({ label, score, accent }: ScoreRingProps) {
  const safeScore = Math.max(0, Math.min(100, score));
  const circumference = 2 * Math.PI * 34;
  const offset = circumference - (safeScore / 100) * circumference;

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4 shadow-glow backdrop-blur">
      <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
        <svg className="h-28 w-28 -rotate-90 transform" viewBox="0 0 88 88">
          <circle cx="44" cy="44" r="34" className="stroke-slate-800" strokeWidth="8" fill="none" />
          <circle
            cx="44"
            cy="44"
            r="34"
            className="transition-all duration-700"
            stroke={accent}
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute text-center">
          <div className="text-2xl font-semibold text-white">{safeScore}</div>
          <div className="text-xs uppercase tracking-[0.3em] text-slate-400">/100</div>
        </div>
      </div>
      <p className="mt-3 text-center text-sm font-medium text-slate-200">{label}</p>
    </div>
  );
}
