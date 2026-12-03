"use client"

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  Code2,
  Gamepad2,
  GitBranch,
  Layers3,
  ListChecks,
  TerminalSquare,
  Trophy,
} from "lucide-react";
import { phaseOneLessons } from "@/data/phase-one";

const STORAGE_KEY = "codek-phase-one-progress";

const miniProjects = [
  { title: "بازی حدس عدد", icon: Gamepad2, color: "#ff9b86", soft: "#32201d" },
  { title: "ماشین‌حساب", icon: TerminalSquare, color: "#8cddf5", soft: "#142f38" },
  { title: "سنگ، کاغذ، قیچی", icon: Trophy, color: "#c5b8ff", soft: "#28203f" },
  { title: "تبدیل‌کننده واحد", icon: Layers3, color: "#f3c94f", soft: "#322a13" },
];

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

  const openExercise = () => {
    if (!selected.exerciseId) return;
    window.dispatchEvent(new CustomEvent("codek:select-exercise", { detail: selected.exerciseId }));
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
                از اولین print تا ساخت تابع و انتشار کد روی GitHub. این فصل را با درس‌های کوتاه، مثال‌های واقعی و شش مأموریت تعاملی تمام کن.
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
                  <p className="text-[18px] font-black">۶</p>
                  <p className="mt-1 text-[9px] font-bold text-[#8f9bb0]">تمرین عملی</p>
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
                                {lesson.duration}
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

                <div className="mt-6 overflow-hidden rounded-xl border-2 border-[#36445f] bg-[#090f1c]">
                  <div className="flex h-9 items-center justify-between border-b border-[#26334a] bg-[#101827] px-4" dir="ltr">
                    <span className="font-mono text-[9px] font-bold text-[#8995ac]">{selected.id === "git" ? "terminal" : "example.py"}</span>
                    <span className="rounded bg-[#202c41] px-2 py-0.5 font-mono text-[7px] font-bold text-[#9eabc4]">{selected.id === "git" ? "BASH" : "PYTHON"}</span>
                  </div>
                  <pre className="overflow-x-auto p-5 text-left font-mono text-[12px] leading-7 text-[#d8deea]" dir="ltr">
                    <code>{selected.code}</code>
                  </pre>
                </div>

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
                  {selected.exerciseId && (
                    <button
                      type="button"
                      onClick={openExercise}
                      className="btn-press inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#36445f] bg-[#241d40] px-5 text-[12px] font-black text-[#d8ceff] shadow-[3px_3px_0_#02050c]"
                    >
                      <Code2 className="size-4" />
                      تمرین این درس
                    </button>
                  )}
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