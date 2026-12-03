"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/data/lesson-types";

const QUIZ_STORAGE_KEY = "codek-phase-one-quiz-scores";

export function LessonQuiz({ lessonId, questions }: { lessonId: string; questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Array<number | null>>(() => questions.map(() => null));
  const [bestScores, setBestScores] = useState<Record<string, number>>({});

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(QUIZ_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === "object") setBestScores(parsed as Record<string, number>);
        }
      } catch {
        // Quiz scores are optional; a bad local value should not block the lesson.
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const answeredCount = answers.filter((answer) => answer !== null).length;
  const score = answers.reduce<number>(
    (total, answer, index) => total + (answer === questions[index].answer ? 1 : 0),
    0,
  );
  const finished = answeredCount === questions.length;
  const bestScore = bestScores[lessonId];

  const chooseAnswer = (questionIndex: number, optionIndex: number) => {
    if (answers[questionIndex] !== null) return;

    const nextAnswers = [...answers];
    nextAnswers[questionIndex] = optionIndex;
    setAnswers(nextAnswers);

    const isLastAnswer = nextAnswers.every((answer) => answer !== null);
    if (isLastAnswer) {
      const nextScore = nextAnswers.reduce<number>(
        (total, answer, index) => total + (answer === questions[index].answer ? 1 : 0),
        0,
      );
      setBestScores((current) => {
        const updated = {
          ...current,
          [lessonId]: Math.max(current[lessonId] ?? 0, nextScore),
        };
        try {
          window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage restrictions.
        }
        return updated;
      });
    }
  };

  const retry = () => setAnswers(questions.map(() => null));

  return (
    <section className="mt-8 overflow-hidden rounded-[20px] border-2 border-[#36445f] bg-[#101827]">
      <div className="flex flex-col gap-3 border-b-2 border-[#36445f] bg-[#182338] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl border-2 border-[#36445f] bg-[#241d40] text-[#bdaaff]">
            <Trophy className="size-5" />
          </span>
          <div>
            <h3 className="text-[16px] font-black">خودسنجی سریع درس</h3>
            <p className="mt-1 text-[9px] font-bold text-[#8f9bb0]">۳ سؤال مفهومی · این بخش جدا از ۳ آزمون عملی درس است</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {bestScore !== undefined && (
            <span className="rounded-lg border border-[#5a4b1c] bg-[#2b2513] px-2.5 py-1.5 text-[9px] font-black text-[#f3d663]">
              بهترین نتیجه: {bestScore.toLocaleString("fa-IR")} از {questions.length.toLocaleString("fa-IR")}
            </span>
          )}
          <span className="rounded-lg bg-[#241d40] px-2.5 py-1.5 text-[9px] font-black text-[#c5b8ff]">
            {answeredCount.toLocaleString("fa-IR")} / {questions.length.toLocaleString("fa-IR")}
          </span>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-6">
        {questions.map((question, questionIndex) => {
          const selectedAnswer = answers[questionIndex];
          const answered = selectedAnswer !== null;
          const selectedCorrectly = selectedAnswer === question.answer;

          return (
            <article key={question.question} className="rounded-2xl border border-[#36445f] bg-[#141e31] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#241d40] text-[10px] font-black text-[#c5b8ff]">
                  {(questionIndex + 1).toLocaleString("fa-IR")}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="text-[12px] font-black leading-7 text-[#e4e7ee]">{question.question}</h4>
                  {question.code && (
                    <pre className="mt-3 overflow-x-auto rounded-xl border border-[#36445f] bg-[#090f1c] p-4 text-left font-mono text-[11px] leading-6 text-[#d8deea]" dir="ltr">
                      <code>{question.code}</code>
                    </pre>
                  )}
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {question.options.map((option, optionIndex) => {
                  const isCorrect = optionIndex === question.answer;
                  const isSelected = selectedAnswer === optionIndex;
                  let optionClass = "border-[#36445f] bg-[#101827] text-[#b0b8c9] hover:border-[#7557f6] hover:bg-[#182338]";

                  if (answered && isCorrect) {
                    optionClass = "border-[#49c78e] bg-[#102b22] text-[#a8edcf]";
                  } else if (answered && isSelected && !isCorrect) {
                    optionClass = "border-[#ff8c76] bg-[#32201d] text-[#ffb39f]";
                  } else if (answered) {
                    optionClass = "border-[#2b3951] bg-[#101827] text-[#66738b]";
                  }

                  return (
                    <button
                      key={`${question.question}-${option}`}
                      type="button"
                      disabled={answered}
                      onClick={() => chooseAnswer(questionIndex, optionIndex)}
                      className={`flex min-h-11 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-right text-[11px] font-bold transition-colors disabled:cursor-default ${optionClass}`}
                      dir="auto"
                    >
                      <span>{option}</span>
                      {answered && isCorrect && <CheckCircle2 className="size-4 shrink-0 text-[#49c78e]" />}
                      {answered && isSelected && !isCorrect && <XCircle className="size-4 shrink-0 text-[#ff8c76]" />}
                    </button>
                  );
                })}
              </div>

              {answered && (
                <div className={`mt-3 flex items-start gap-2 rounded-xl border p-3 ${
                  selectedCorrectly ? "border-[#275b45] bg-[#102b22]" : "border-[#6e3b31] bg-[#32201d]"
                }`}>
                  {selectedCorrectly ? (
                    <Check className="mt-0.5 size-4 shrink-0 text-[#49c78e]" strokeWidth={3} />
                  ) : (
                    <XCircle className="mt-0.5 size-4 shrink-0 text-[#ff8c76]" />
                  )}
                  <p className={`text-[10px] font-bold leading-6 ${selectedCorrectly ? "text-[#a8edcf]" : "text-[#ffc0b3]"}`}>
                    <span className="font-black">{selectedCorrectly ? "آفرین! " : "اشکالی ندارد؛ "}</span>
                    {question.explanation}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {finished && (
        <div className="flex flex-col gap-4 border-t-2 border-[#36445f] bg-[#182338] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <span className={`grid size-12 place-items-center rounded-xl border-2 border-[#36445f] ${
              score === questions.length ? "bg-[#49c78e] text-[#0b1120]" : "bg-[#ffd84d] text-[#101626]"
            }`}>
              <Trophy className="size-6" />
            </span>
            <div>
              <p className="text-[15px] font-black">
                نتیجه: {score.toLocaleString("fa-IR")} از {questions.length.toLocaleString("fa-IR")}
              </p>
              <p className="mt-1 text-[10px] font-bold text-[#98a4b9]">
                {score === questions.length
                  ? "عالی بود! این درس را واقعاً یاد گرفتی."
                  : score >= 2
                    ? "خوب بود! توضیح سؤال اشتباه را یک بار دیگر بخوان."
                    : "بهتر است مثال‌های درس را مرور کنی و دوباره تلاش کنی."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#36445f] bg-[#141e31] px-4 py-2.5 text-[11px] font-black text-[#d8ceff] transition-colors hover:border-[#7557f6]"
          >
            <RotateCcw className="size-4" />
            تلاش دوباره
          </button>
        </div>
      )}
    </section>
  );
}