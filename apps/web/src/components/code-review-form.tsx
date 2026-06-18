import type { ReviewRequest } from "@codementor/shared";
import { languageOptions } from "@/lib/languages";

type CodeReviewFormProps = {
  language: ReviewRequest["language"];
  code: string;
  hasEditedCode: boolean;
  loading: boolean;
  error: string | null;
  onLanguageChange: (value: ReviewRequest["language"]) => void;
  onCodeChange: (value: string) => void;
  onSubmit: () => void;
};

export function CodeReviewForm({
  language,
  code,
  hasEditedCode,
  loading,
  error,
  onLanguageChange,
  onCodeChange,
  onSubmit
}: CodeReviewFormProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-ink-900/90 p-6 shadow-glow backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent-200/80">Review input</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Paste code and get an AI review</h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
          {code.length.toLocaleString()} chars
        </span>
      </div>

      <div className="mt-6 grid gap-4">
        <label className="grid gap-2 text-sm text-slate-200">
          Language
          <select
            value={language}
            onChange={(event) => onLanguageChange(event.target.value as ReviewRequest["language"])}
            className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-accent-400"
          >
            {languageOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-slate-950 text-white">
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm text-slate-200">
          Code editor
          <textarea
            value={code}
            onChange={(event) => onCodeChange(event.target.value)}
            spellCheck={false}
            className="min-h-[360px] rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-4 font-mono text-sm leading-6 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-accent-400"
            placeholder="Paste code here..."
          />
        </label>

        {error ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-100">
            {error}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-xl text-xs leading-6 text-slate-400">
            {hasEditedCode ? "Custom code detected. Submit when ready." : "A starter sample is loaded for the selected language."}
          </p>
          <button
            type="button"
            onClick={onSubmit}
            disabled={loading || code.trim().length === 0}
            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-accent-500 to-pink-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Reviewing..." : "Run AI Review"}
          </button>
        </div>
      </div>
    </section>
  );
}
