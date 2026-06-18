import { useEffect, useState } from "react";
import type { ReviewRecord, ReviewRequest, SupportedLanguage } from "@codementor/shared";
import { createCodeReview, fetchReviewHistory } from "@/lib/api";
import { starterCodeByLanguage } from "@/lib/languages";
import { CodeReviewForm } from "@/components/code-review-form";
import { ReviewHistory } from "@/components/review-history";
import { ReviewResults } from "@/components/review-results";

const defaultLanguage: SupportedLanguage = "typescript";

export function App() {
  const [language, setLanguage] = useState<SupportedLanguage>(defaultLanguage);
  const [code, setCode] = useState(starterCodeByLanguage[defaultLanguage]);
  const [hasEditedCode, setHasEditedCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [review, setReview] = useState<ReviewRecord | null>(null);
  const [history, setHistory] = useState<ReviewRecord[]>([]);
  const [historyError, setHistoryError] = useState<string | null>(null);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        setHistoryLoading(true);
        const records = await fetchReviewHistory();
        setHistory(records);
      } catch (loadError) {
        setHistoryError(loadError instanceof Error ? loadError.message : "Failed to load review history.");
      } finally {
        setHistoryLoading(false);
      }
    };

    void loadHistory();
  }, []);

  const handleLanguageChange = (nextLanguage: SupportedLanguage) => {
    setLanguage(nextLanguage);
    if (!hasEditedCode) {
      setCode(starterCodeByLanguage[nextLanguage]);
    }
  };

  const handleCodeChange = (nextCode: string) => {
    setHasEditedCode(true);
    setCode(nextCode);
  };

  const handleSubmit = async () => {
    if (loading) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const request: ReviewRequest = {
        language,
        code
      };

      const createdReview = await createCodeReview(request);
      setReview(createdReview);
      setHistory((currentHistory) => [createdReview, ...currentHistory.filter((item) => item.id !== createdReview.id)]);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Failed to create review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(249,115,22,0.18),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(244,114,182,0.16),_transparent_30%),linear-gradient(180deg,_#050816_0%,_#090d1a_100%)] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <header className="rounded-[32px] border border-white/10 bg-white/5 px-6 py-8 shadow-glow backdrop-blur-xl sm:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs uppercase tracking-[0.45em] text-accent-200/80">CodeMentor AI</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Production-grade AI code review for modern teams.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
                Paste code, choose a language, and get structured feedback with scores, bugs, improvements, best practices, and a refined version stored in PostgreSQL.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:w-[24rem]">
              <StatPill label="History" value={`${history.length}`} />
              <StatPill label="Scores" value="4" />
              <StatPill label="AI" value="OpenAI" />
            </div>
          </div>
        </header>

        <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <CodeReviewForm
              language={language}
              code={code}
              hasEditedCode={hasEditedCode}
              loading={loading}
              error={error}
              onLanguageChange={handleLanguageChange}
              onCodeChange={handleCodeChange}
              onSubmit={() => void handleSubmit()}
            />
            <ReviewResults review={review} />
          </div>

          <div className="space-y-8">
            <section className="rounded-[28px] border border-white/10 bg-ink-900/80 p-6 shadow-glow backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.3em] text-accent-200/80">Workflow</p>
              <div className="mt-5 space-y-4 text-sm leading-6 text-slate-300">
                <WorkflowStep index="01" title="Paste code" description="Drop in a function, class, service, or query to review." />
                <WorkflowStep index="02" title="Select language" description="Choose the closest language so the prompt is accurate." />
                <WorkflowStep index="03" title="Review and store" description="Receive scores, refactors, and persist the result automatically." />
              </div>
            </section>

            {historyError ? (
              <section className="rounded-[28px] border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-100 shadow-glow">
                {historyError}
              </section>
            ) : null}

            <ReviewHistory reviews={history} loading={historyLoading} />
          </div>
        </div>
      </div>
    </main>
  );
}

type StatPillProps = {
  label: string;
  value: string;
};

function StatPill({ label, value }: StatPillProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/40 px-4 py-4 text-center shadow-glow">
      <div className="text-[0.65rem] uppercase tracking-[0.35em] text-slate-400">{label}</div>
      <div className="mt-2 text-2xl font-semibold text-white">{value}</div>
    </div>
  );
}

type WorkflowStepProps = {
  index: string;
  title: string;
  description: string;
};

function WorkflowStep({ index, title, description }: WorkflowStepProps) {
  return (
    <div className="flex gap-4 rounded-3xl border border-white/10 bg-white/5 p-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-pink-500 text-sm font-semibold text-white">
        {index}
      </div>
      <div>
        <h3 className="text-base font-semibold text-white">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-300">{description}</p>
      </div>
    </div>
  );
}
