"use client"

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  Code2,
  Eye,
  EyeOff,
  Gamepad2,
  GitBranch,
  Layers3,
  ListChecks,
  TerminalSquare,
  Trophy,
} from "lucide-react";
import { phaseOneLessons } from "@/data/phase-one-lessons";
import { phaseOneExercises, type Exercise } from "@/data/phase-one";
import type { LessonExample } from "@/data/lesson-types";
import { LessonQuiz } from "./lesson-quiz";

const STORAGE_KEY = "codek-phase-one-progress";

const miniProjects = [
  { title: "بازی حدس عدد", icon: Gamepad2, color: "#ff9b86", soft: "#32201d" },
  { title: "ماشین‌حساب", icon: TerminalSquare, color: "#8cddf5", soft: "#142f38" },
  { title: "سنگ، کاغذ، قیچی", icon: Trophy, color: "#c5b8ff", soft: "#28203f" },
  { title: "تبدیل‌کننده واحد", icon: Layers3, color: "#f3c94f", soft: "#322a13" },
];

function LessonExampleCard({ example, index }: { example: LessonExample; index: number }) {
  const [showOutput, setShowOutput] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl border-2 border-[#36445f] bg-[#101827]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#36445f] bg-[#182338] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-lg bg-[#241d40] text-[9px] font-black text-[#c5b8ff]">
            {(index + 1).toLocaleString("fa-IR")}
          </span>
          <h4 className="text-[12px] font-black">{example.title}</h4>
        </div>
        <span className="rounded-md bg-[#202c41] px-2 py-1 font-mono text-[7px] font-bold text-[#9eabc4]" dir="ltr">
          {example.language === "bash" ? "TERMINAL" : "PYTHON"}
        </span>
      </div>

      <pre className="overflow-x-auto bg-[#090f1c] p-5 text-left font-mono text-[12px] leading-7 text-[#d8deea]" dir="ltr">
        <code>{example.code}</code>
      </pre>

      <div className="border-t border-[#26334a] p-4">
        <button
          type="button"
          onClick={() => setShowOutput((value) => !value)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#5a4b1c] bg-[#2b2513] px-3 py-2 text-[10px] font-black text-[#f3d663] transition-colors hover:bg-[#3a3218]"
        >
          {showOutput ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
          {showOutput ? "پنهان‌کردن خروجی" : "اول حدس بزن؛ بعد خروجی را ببین"}
        </button>

        {showOutput && (
          <div className="mt-3 overflow-hidden rounded-xl border border-[#275b45] bg-[#102b22]">
            <div className="border-b border-[#275b45] px-3 py-1.5 text-[8px] font-black text-[#8ce0ba]">خروجی برنامه</div>
            <pre className="overflow-x-auto p-4 text-left font-mono text-[11px] leading-6 text-[#a8edcf]" dir="ltr">
              <code>{example.output}</code>
            </pre>
          </div>
        )}

        <p className="mt-3 text-[11px] font-medium leading-7 text-[#a8b3c7]">
          <span className="font-black text-[#d8ceff]">چرا این اتفاق می‌افتد؟ </span>
          {example.explanation}
        </p>
      </div>
    </article>
  );
}

function LessonExams({ lessonId, onStart }: { lessonId: string; onStart: (exercise: Exercise) => void }) {
  const exams = phaseOneExercises.filter((exercise) => exercise.lessonId === lessonId);

  return (
    <section className="mt-8 overflow-hidden rounded-[20px] border-2 border-[#5b4a91] bg-[#17152b]">
      <div className="flex flex-col gap-2 border-b-2 border-[#5b4a91] bg-[#241d40] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl border-2 border-[#5b4a91] bg-[#101827] text-[#bdaaff]">
            <Trophy className="size-5" />
          </span>
          <div>
            <h3 className="text-[16px] font-black">۳ آزمون عملی این درس</h3>
            <p className="mt-1 text-[9px] font-bold text-[#a79bc9]">هر آزمون کد و آزمون‌های خودکار خودش را دارد</p>
          </div>
        </div>
        <span className="w-fit rounded-lg bg-[#101827] px-2.5 py-1.5 text-[9px] font-black text-[#c5b8ff]">
          داخل Code Space
        </span>
      </div>

      <div className="grid gap-3 p-4 sm:p-5">
        {exams.map((exam) => (
          <article key={exam.id} className="flex flex-col gap-4 rounded-2xl border border-[#443a6c] bg-[#101827] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#241d40] text-[12px] font-black text-[#c5b8ff]">
                {exam.examNumber.toLocaleString("fa-IR")}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-[13px] font-black">{exam.title}</h4>
                  <span className="rounded-md bg-[#241d40] px-2 py-0.5 text-[7px] font-black text-[#c5b8ff]">{exam.level}</span>
                </div>
                <p className="mt-1.5 text-[10px] font-bold text-[#8f9bb0]">{exam.concept}</p>
                <p className="mt-2 text-[10px] font-medium leading-6 text-[#aab4c7]">{exam.prompt}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onStart(exam)}
              className="btn-press inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border-2 border-[#0b1120] bg-[#7557f6] px-4 text-[10px] font-black text-white shadow-[3px_3px_0_#02050c]"
            >
              <Code2 className="size-3.5" />
              شروع آزمون
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export function PhaseOneCourse() {
  const [selectedId, setSelectedId] = useState(phaseOneLessons[0].id);
  const [completed, setCompleted] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  const selectedIndex = phaseOneLessons.findIndex((lesson) => lesson.id === selectedId);
  const selected = phaseOneLessons[selectedIndex] ?? phaseOneLessons[0];
  const groups = useMemo(() => [...new Set(phaseOneLessons.map((lesson) => lesson.group))], []);
  const progress = Math.round((completed.length / phaseOneLessons.length) * 100);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setCompleted([...new Set(parsed.filter((item): item is string => (
              typeof item === "string" && phaseOneLessons.some((lesson) => lesson.id === item)
            )))]);
          }
        }
      } catch {
        // A broken local value should not block learning.
      }
      setLoaded(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed, loaded]);

  const completeAndContinue = () => {
    setCompleted((current) => current.includes(selected.id) ? current : [...current, selected.id]);
    const nextLesson = phaseOneLessons[selectedIndex + 1];
    if (nextLesson) setSelectedId(nextLesson.id);
  };

  const openExercise = (exercise: Exercise) => {
    window.dispatchEvent(new CustomEvent("codek:select-exercise", { detail: exercise.id }));
    window.setTimeout(() => {
      document.getElementById("code-space")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  };

  return (
    <>
      <section className="relative overflow-hidden border-b-2 border-[#36445f]">
        <div className="grid-paper absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="absolute -right-24 top-0 size-72 rounded-full bg-[#7557f6]/15 blur-3xl" aria-hidden="true" />
        <div className="container-site relative py-10 sm:py-14">
          <div className="flex items-center gap-2 text-[11px] font-bold text-[#8f9bb0]">
            <Link href="/" className="transition-colors hover:text-[#bdaaff]">خانه</Link>
            <ChevronLeft className="size-3.5" />
            <Link href="/#roadmap" className="transition-colors hover:text-[#bdaaff]">نقشه‌ی راه</Link>
            <ChevronLeft className="size-3.5" />
            <span className="text-[#c5b8ff]">فصل اول</span>
          </div>

          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_390px]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-[#36445f] bg-[#241d40] px-3 py-1.5 text-[11px] font-black text-[#c5b8ff] shadow-[2px_2px_0_#02050c]">
                <BookOpen className="size-4" />
                فصل ۰۱ · ماه ۱ و ۲
              </div>
              <h1 className="mt-5 text-[38px] font-black leading-[1.35] sm:text-[52px]">
                مبانی <span className="text-[#bdaaff]">پایتون</span>
              </h1>
              <p className="mt-4 max-w-[620px] text-[15px] font-medium leading-8 text-[#a8b3c7] sm:text-[17px]">
                از اولین print تا ساخت تابع و انتشار کد روی GitHub. هر درس را با توضیح قدم‌به‌قدم، مثال و خروجی واقعی یاد بگیر و با سه آزمون عملی خودت را بسنج.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#lessons"
                  className="btn-press inline-flex h-[50px] items-center gap-2 rounded-[14px] border-2 border-[#36445f] bg-[#7557f6] px-5 text-[13px] font-black text-white shadow-[4px_4px_0_#02050c]"
                >
                  <BookOpen className="size-4" />
                  {completed.length > 0 ? "ادامه‌ی یادگیری" : "شروع فصل اول"}
                  <ArrowLeft className="size-4" />
                </a>
                <a
                  href="#code-space"
                  className="btn-press inline-flex h-[50px] items-center gap-2 rounded-[14px] border-2 border-[#36445f] bg-[#141e31] px-5 text-[13px] font-black shadow-[4px_4px_0_#02050c]"
                >
                  <Code2 className="size-4 text-[#49c78e]" />
                  رفتن به Code Space
                </a>
              </div>
            </div>

            <div className="rounded-[24px] border-2 border-[#36445f] bg-[#141e31] p-5 shadow-[6px_6px_0_#02050c] sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-[#98a4b9]">پیشرفت این فصل</p>
                  <p className="mt-1 text-[26px] font-black">{progress.toLocaleString("fa-IR")}٪</p>
                </div>
                <span className="grid size-12 place-items-center rounded-xl border-2 border-[#36445f] bg-[#241d40] text-[#bdaaff]">
                  <Trophy className="size-6" />
                </span>
              </div>
              <div className="mt-4 h-3 overflow-hidden rounded-full border border-[#36445f] bg-[#0b1120]" dir="ltr">
                <div
                  className="h-full rounded-full bg-[#49c78e] transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-3 text-[10px] font-bold text-[#8f9bb0]">
                {completed.length.toLocaleString("fa-IR")} از {phaseOneLessons.length.toLocaleString("fa-IR")} درس کامل شده · ذخیره روی همین دستگاه
              </p>
              <div className="mt-5 grid grid-cols-3 gap-2 border-t border-dashed border-[#36445f] pt-4 text-center">
                <div>
                  <p className="text-[18px] font-black">۱۰</p>
                  <p className="mt-1 text-[9px] font-bold text-[#8f9bb0]">درس کوتاه</p>
                </div>
                <div className="border-x border-[#36445f]">
                  <p className="text-[18px] font-black">۳۰</p>
                  <p className="mt-1 text-[9px] font-bold text-[#8f9bb0]">آزمون عملی</p>
                </div>
                <div>
                  <p className="text-[18px] font-black">۴</p>
                  <p className="mt-1 text-[9px] font-bold text-[#8f9bb0]">پروژه کوچک</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="lessons" className="scroll-mt-24 bg-[#0b1120] py-14 sm:py-18">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-[330px_minmax(0,1fr)]">
            <aside className="h-fit rounded-[22px] border-2 border-[#36445f] bg-[#141e31] p-4 shadow-[5px_5px_0_#02050c] lg:sticky lg:top-24">
              <div className="flex items-center justify-between px-1 pb-3">
                <span className="flex items-center gap-2 text-[12px] font-black">
                  <ListChecks className="size-4 text-[#bdaaff]" />
                  سرفصل‌های فصل اول
                </span>
                <span className="rounded-md bg-[#241d40] px-2 py-1 text-[8px] font-black text-[#c5b8ff]">
                  {phaseOneLessons.length.toLocaleString("fa-IR")} درس
                </span>
              </div>

              <div className="space-y-4">
                {groups.map((group) => (
                  <div key={group}>
                    <p className="mb-1.5 px-2 text-[9px] font-black text-[#71809b]">{group}</p>
                    <div className="space-y-1">
                      {phaseOneLessons.filter((lesson) => lesson.group === group).map((lesson) => {
                        const lessonNumber = phaseOneLessons.findIndex((item) => item.id === lesson.id) + 1;
                        const active = lesson.id === selectedId;
                        const done = completed.includes(lesson.id);
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => setSelectedId(lesson.id)}
                            className={`flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-2.5 text-right transition-colors ${
                              active
                                ? "border-[#7557f6] bg-[#241d40]"
                                : "border-transparent hover:border-[#36445f] hover:bg-[#101827]"
                            }`}
                          >
                            <span className={`grid size-7 shrink-0 place-items-center rounded-lg border text-[9px] font-black ${
                              done
                                ? "border-[#49c78e] bg-[#49c78e] text-[#0b1120]"
                                : active
                                  ? "border-[#7557f6] bg-[#7557f6] text-white"
                                  : "border-[#36445f] bg-[#101827] text-[#8f9bb0]"
                            }`}>
                              {done ? <Check className="size-3.5" strokeWidth={3} /> : lessonNumber.toLocaleString("fa-IR")}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className={`block truncate text-[11px] font-black ${active ? "text-[#e3dcff]" : "text-[#c2c9d6]"}`}>
                                {lesson.title}
                              </span>
                              <span className="mt-1 flex items-center gap-1 text-[8px] font-bold text-[#71809b]">
                                <Clock3 className="size-3" />
                                {lesson.duration} · ۳ آزمون
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <article className="min-w-0 overflow-hidden rounded-[22px] border-2 border-[#36445f] bg-[#141e31] shadow-[5px_5px_0_#02050c]">
              <div className="border-b-2 border-[#36445f] bg-[#182338] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-lg bg-[#241d40] px-2.5 py-1.5 text-[9px] font-black text-[#c5b8ff]">
                    {selected.group}
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#8f9bb0]">
                    <Clock3 className="size-3.5" />
                    {selected.duration}
                  </span>
                </div>
                <h2 className="mt-4 text-[25px] font-black leading-[1.5] sm:text-[31px]">{selected.title}</h2>
                <p className="mt-3 text-[13px] font-medium leading-8 text-[#aab4c7] sm:text-[14px]">{selected.summary}</p>
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="flex items-center gap-2 text-[13px] font-black">
                  <CheckCircle2 className="size-5 text-[#49c78e]" />
                  در این درس یاد می‌گیری
                </h3>
                <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  {selected.points.map((point) => (
                    <div key={point} className="flex items-start gap-2 rounded-xl border border-[#36445f] bg-[#101827] p-3">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-[#49c78e]" strokeWidth={3} />
                      <p className="text-[10px] font-bold leading-6 text-[#b0b8c9]">{point}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 space-y-4">
                  {selected.sections.map((section, sectionIndex) => (
                    <section key={section.title} className="rounded-2xl border border-[#36445f] bg-[#101827] p-5 sm:p-6">
                      <div className="flex items-center gap-2.5">
                        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#241d40] text-[10px] font-black text-[#c5b8ff]">
                          {(sectionIndex + 1).toLocaleString("fa-IR")}
                        </span>
                        <h3 className="text-[16px] font-black">{section.title}</h3>
                      </div>
                      <div className="mt-3 space-y-3">
                        {section.body.map((paragraph) => (
                          <p key={paragraph} className="text-[12px] font-medium leading-8 text-[#aab4c7]">{paragraph}</p>
                        ))}
                      </div>
                      {section.bullets && (
                        <ul className="mt-4 space-y-2">
                          {section.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2 text-[11px] font-bold leading-7 text-[#c2c9d6]">
                              <Check className="mt-1.5 size-3.5 shrink-0 text-[#49c78e]" strokeWidth={3} />
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>

                <div className="mt-9">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="flex items-center gap-2 text-[18px] font-black">
                      <Code2 className="size-5 text-[#49c78e]" />
                      مثال‌های گام‌به‌گام
                    </h3>
                    <span className="text-[10px] font-bold text-[#8f9bb0]">اول خروجی را حدس بزن، بعد جوابت را بررسی کن</span>
                  </div>
                  <div className="mt-4 space-y-4">
                    {selected.examples.map((example, index) => (
                      <LessonExampleCard key={example.title} example={example} index={index} />
                    ))}
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border-2 border-[#6e3b31] bg-[#32201d] p-5 sm:p-6">
                  <h3 className="flex items-center gap-2 text-[15px] font-black text-[#ffb39f]">
                    <AlertTriangle className="size-5" />
                    اشتباه‌هایی که تازه‌کارها زیاد انجام می‌دهند
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {selected.mistakes.map((mistake) => (
                      <li key={mistake} className="flex items-start gap-2 text-[11px] font-medium leading-7 text-[#ffc0b3]">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#ff8c76]" />
                        {mistake}
                      </li>
                    ))}
                  </ul>
                </div>

                <LessonQuiz key={selected.id} lessonId={selected.id} questions={selected.quiz} />

                <LessonExams lessonId={selected.id} onStart={openExercise} />

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={completeAndContinue}
                    className="btn-press inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#36445f] bg-[#49c78e] px-5 text-[12px] font-black text-[#102a20] shadow-[3px_3px_0_#02050c]"
                  >
                    <CheckCircle2 className="size-4" />
                    {selectedIndex === phaseOneLessons.length - 1 ? "تمام کردن فصل" : "تکمیل و درس بعد"}
                    <ArrowLeft className="size-4" />
                  </button>

                </div>
              </div>
            </article>
          </div>

          <div className="mt-12">
            <div className="flex items-center gap-2">
              <Gamepad2 className="size-5 text-[#ff9b86]" />
              <h2 className="text-[20px] font-black">چهار پروژه‌ی کوچک این فصل</h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {miniProjects.map((project) => {
                const Icon = project.icon;
                return (
                  <div key={project.title} className="rounded-2xl border-2 border-[#36445f] bg-[#141e31] p-4 shadow-[3px_3px_0_#02050c]">
                    <span className="grid size-10 place-items-center rounded-xl border border-[#36445f]" style={{ backgroundColor: project.soft, color: project.color }}>
                      <Icon className="size-5" />
                    </span>
                    <p className="mt-3 text-[13px] font-black">{project.title}</p>
                    <p className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-[#8f9bb0]">
                      <GitBranch className="size-3" />
                      مناسب اولین Repository
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}