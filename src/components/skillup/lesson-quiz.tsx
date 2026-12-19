"use client";

import { useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

/**
 * Interactive 1-question quiz for Skill Up WhatsApp API lessons.
 * All user-facing strings are passed from translation files.
 */
export function LessonQuiz({
  heading,
  question,
  options,
  correctIndex,
  correctMessage,
  wrongMessage,
}: {
  heading: string;
  question: string;
  options: [string, string, string];
  correctIndex: number;
  correctMessage: string;
  wrongMessage: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const isCorrect = selected === correctIndex;

  return (
    <section className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="text-xs font-bold uppercase tracking-wide text-primary">
        {heading}
      </p>
      <h2 className="mt-2 text-lg font-bold leading-snug text-foreground">
        {question}
      </h2>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        {options.map((opt, idx) => {
          const picked = selected === idx;
          const rightChoice = selected !== null && idx === correctIndex;
          const wrongChoice = picked && idx !== correctIndex;

          return (
            <button
              key={idx}
              type="button"
              aria-pressed={picked}
              onClick={() => setSelected(idx)}
              className={`min-h-11 cursor-pointer rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                rightChoice
                  ? "border-primary bg-primary-soft text-primary"
                  : wrongChoice
                    ? "border-destructive bg-destructive/10 text-destructive"
                    : "border-border bg-background text-foreground hover:border-primary/50 hover:bg-primary-soft/50"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null ? (
        <div
          role="status"
          className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm leading-relaxed ${
            isCorrect
              ? "border-primary/30 bg-primary-soft text-foreground"
              : "border-destructive/30 bg-destructive/10 text-foreground"
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          ) : (
            <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
          )}
          <p className="font-medium">
            {isCorrect ? correctMessage : wrongMessage}
          </p>
        </div>
      ) : null}
    </section>
  );
}
