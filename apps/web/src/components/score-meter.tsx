type ScoreMeterProps = {
  label: string;
  value: number;
  accent: string;
};

export function ScoreMeter({ label, value, accent }: ScoreMeterProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-glow backdrop-blur">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-200">{label}</span>
        <span className="text-lg font-semibold text-white">{value}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${value}%`, background: accent }}
        />
      </div>
    </div>
  );
}
