import type { ReviewRecord } from "@codementor/shared";
import { formatDateTime } from "@/lib/format";

type ReviewHistoryProps = {
  reviews: ReviewRecord[];
  loading: boolean;
};

export function ReviewHistory({ reviews, loading }: ReviewHistoryProps) {
  return (
    <section className="rounded-[28px] border border-white/10 bg-ink-900/80 p-6 shadow-glow backdrop-blur-xl">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-accent-200/80">History</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Saved reviews</h2>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-300">
          {reviews.length} entries
        </span>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-28 animate-pulse rounded-2xl bg-white/5" />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-white/5 p-6 text-sm text-slate-300">
          Submit a review to start building history.
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <article key={review.id} className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-accent-400/40 hover:bg-white/7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">{review.language.toUpperCase()}</p>
                  <p className="text-xs text-slate-400">{formatDateTime(review.createdAt)}</p>
                </div>
                <div className="flex gap-2 text-xs text-slate-200">
                  <span className="rounded-full bg-white/10 px-2 py-1">Q {review.qualityScore}</span>
                  <span className="rounded-full bg-white/10 px-2 py-1">S {review.securityScore}</span>
                  <span className="rounded-full bg-white/10 px-2 py-1">R {review.readabilityScore}</span>
                </div>
              </div>
              <p className="mt-3 line-clamp-3 text-sm text-slate-300">{review.improvements[0] ?? "Review completed successfully."}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
