import type { ReviewRecord } from "@codementor/shared";
import { ScoreMeter } from "./score-meter";

type ReviewResultsProps = {
  review: ReviewRecord | null;
};

const scoreAccent = "linear-gradient(90deg, #f97316 0%, #fb7185 100%)";

export function ReviewResults({ review }: ReviewResultsProps) {
  if (!review) {
    return (
      <section className="rounded-[28px] border border-dashed border-white/10 bg-white/5 p-6 text-slate-300 shadow-glow backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-accent-200/80">Results</p>
        <h2 className="mt-2 text-xl font-semibold text-white">Your review will appear here</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
          Submit code to get quality, performance, security, and readability scores together with bugs, improvements, best practices, and a refactored version.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-[28px] border border-white/10 bg-ink-900/90 p-6 shadow-glow backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent-200/80">AI Review</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Latest analysis</h2>
        </div>
        <span className="rounded-full border border-accent-400/30 bg-accent-500/10 px-3 py-1 text-sm text-accent-100">
          Model {review.model}
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <ScoreMeter label="Code quality" value={review.qualityScore} accent={scoreAccent} />
        <ScoreMeter label="Performance" value={review.performanceScore} accent={scoreAccent} />
        <ScoreMeter label="Security" value={review.securityScore} accent={scoreAccent} />
        <ScoreMeter label="Readability" value={review.readabilityScore} accent={scoreAccent} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <DetailPanel title="Bugs found" items={review.bugsFound} />
        <DetailPanel title="Improvements" items={review.improvements} />
        <DetailPanel title="Best practices" items={review.bestPractices} />
      </div>

      <div className="mt-6 rounded-3xl border border-white/10 bg-black/30 p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-white">Improved version</h3>
          <span className="text-xs uppercase tracking-[0.25em] text-slate-400">Refactored output</span>
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl bg-slate-950/80 p-4 text-sm leading-6 text-slate-200">
          <code>{review.improvedCode}</code>
        </pre>
      </div>
    </section>
  );
}

type DetailPanelProps = {
  title: string;
  items: string[];
};

function DetailPanel({ title, items }: DetailPanelProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
      <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-accent-100">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
          {items.map((item) => (
            <li key={item} className="rounded-2xl border border-white/5 bg-black/20 px-3 py-2">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm text-slate-400">No items reported.</p>
      )}
    </div>
  );
}
