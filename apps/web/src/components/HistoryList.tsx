import type { ReviewRecord } from "@codementor/shared";

type HistoryListProps = {
  reviews: ReviewRecord[];
};

export function HistoryList({ reviews }: HistoryListProps) {
  if (reviews.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-950/60 p-6 text-sm text-slate-400">
        No saved reviews yet. Submit a code sample to build your history.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {reviews.map((review) => (
        <article key={review.id} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4 shadow-glow backdrop-blur">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-white">{review.language}</p>
              <p className="mt-1 text-xs text-slate-500">{new Date(review.createdAt).toLocaleString()}</p>
            </div>
            <div className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-300">
              {review.qualityScore}/100 quality
            </div>
          </div>
          <p className="mt-3 line-clamp-3 text-sm text-slate-300">{review.improvements[0] ?? "Review completed successfully."}</p>
        </article>
      ))}
    </div>
  );
}
