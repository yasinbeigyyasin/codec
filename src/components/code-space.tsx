"use client";

import dynamic from "next/dynamic";
import { useCallback, useMemo, useRef, useState, useEffect } from "react";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";
import {
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Lightbulb,
  LoaderCircle,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
  Trophy,
  XCircle,
} from "lucide-react";
import {
  buildTestCode,
  checkTerminalCommands,
  phaseOneExercises,
  type Exercise,
} from "@/data/phase-one";

const CodeMirror = dynamic(() => import("@uiw/react-codemirror"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[340px] place-items-center bg-[#0d1424] text-xs font-bold text-[#7f8ba3]">
      در حال بارگذاری ویرایشگر...
    </div>
  ),
});

type TestResult = {
  name: string;
  passed: boolean;
  actual?: string;
  expected?: string;
  error?: string;
};

const levelStyles: Record<Exercise["level"], string> = {
  "آسان": "bg-[#102b22] text-[#8ce0ba]",
  "متوسط": "bg-[#2f2813] text-[#f3d663]",
  "پروژه": "bg-[#241d40] text-[#c5b8ff]",
};

export function CodeSpace() {
  const [selectedId, setSelectedId] = useState(phaseOneExercises[0].id);
  const [lessonFilter, setLessonFilter] = useState(phaseOneExercises[0].lessonId);
  const selected = phaseOneExercises.find((exercise) => exercise.id === selectedId) ?? phaseOneExercises[0];
  const lessonOptions = useMemo(() => {
    const seen = new Set<string>();
    return phaseOneExercises.filter((exercise) => {
      if (seen.has(exercise.lessonId)) return false;
      seen.add(exercise.lessonId);
      return true;
    });
  }, []);
  const visibleExercises = useMemo(
    () => lessonFilter === "all"
      ? phaseOneExercises
      : phaseOneExercises.filter((exercise) => exercise.lessonId === lessonFilter),
    [lessonFilter],
  );
  const [code, setCode] = useState(selected.starterCode);
  const [output, setOutput] = useState("");
  const [stderr, setStderr] = useState("");
  const [error, setError] = useState("");
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [running, setRunning] = useState(false);
  const [runtimeStatus, setRuntimeStatus] = useState<"idle" | "loading" | "ready">("idle");

  const workerRef = useRef<Worker | null>(null);
  const activeRunRef = useRef(0);
  const timeoutRef = useRef<number | null>(null);
  const extensions = useMemo(() => [python()], []);

  const clearRunTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopWorker = useCallback(() => {
    activeRunRef.current += 1;
    clearRunTimeout();
    workerRef.current?.terminate();
    workerRef.current = null;
    setRunning(false);
    setRuntimeStatus("idle");
  }, [clearRunTimeout]);

  useEffect(() => {
    return () => {
      activeRunRef.current += 1;
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      workerRef.current?.terminate();
    };
  }, []);

  const armTimeout = (milliseconds: number) => {
    clearRunTimeout();
    timeoutRef.current = window.setTimeout(() => {
      stopWorker();
      setError("زمان اجرا تمام شد. شاید حلقه‌ات بی‌نهایت شده باشد یا دانلود محیط پایتون کامل نشده باشد!");
    }, milliseconds);
  };

  const createWorker = () => {
    if (workerRef.current) return workerRef.current;

    const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
    const worker = new Worker(`${basePath}/pyodide-worker.js`, { type: "module" });

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data;
      if (data.type === "status") {
        setRuntimeStatus(data.status);
        if (data.status === "ready") armTimeout(10000);
        return;
      }

      if (data.type !== "result" || data.runId !== activeRunRef.current) return;

      clearRunTimeout();
      setOutput(data.output ?? "");
      setStderr(data.stderr ?? "");
      setError(data.error ?? "");
      setResults(data.results ?? null);
      setRunning(false);
    };

    worker.onerror = () => {
      clearRunTimeout();
      setError("محیط پایتون بارگذاری نشد. اتصال اینترنت را بررسی و دوباره تلاش کن.");
      setRunning(false);
      setRuntimeStatus("idle");
      workerRef.current?.terminate();
      workerRef.current = null;
    };

    workerRef.current = worker;
    return worker;
  };

  const selectExercise = useCallback((exercise: Exercise) => {
    if (exercise.id === selectedId) {
      setLessonFilter(exercise.lessonId);
      return;
    }
    stopWorker();
    setLessonFilter(exercise.lessonId);
    setSelectedId(exercise.id);
    setCode(exercise.starterCode);
    setOutput("");
    setStderr("");
    setError("");
    setResults(null);
  }, [selectedId, stopWorker]);

  const chooseLesson = (lessonId: string) => {
    setLessonFilter(lessonId);
    if (lessonId === "all") return;
    const firstExercise = phaseOneExercises.find((exercise) => exercise.lessonId === lessonId);
    if (firstExercise) selectExercise(firstExercise);
  };

  useEffect(() => {
    const handleExerciseRequest = (event: Event) => {
      const exerciseId = (event as CustomEvent<string>).detail;
      const exercise = phaseOneExercises.find((item) => item.id === exerciseId);
      if (exercise) selectExercise(exercise);
    };

    window.addEventListener("codek:select-exercise", handleExerciseRequest);
    return () => window.removeEventListener("codek:select-exercise", handleExerciseRequest);
  }, [selectExercise]);

  const runCode = () => {
    if (running) return;

    if (selected.mode === "terminal") {
      const commandResults = checkTerminalCommands(code, selected.commands ?? []);
      const terminalResults = selected.cases.map((testCase, index) => ({
        name: testCase.name,
        passed: commandResults[index]?.passed ?? false,
        actual: commandResults[index]?.actual ?? "دستوری نوشته نشده",
        expected: commandResults[index]?.expected ?? "",
      }));
      const passed = terminalResults.filter((result) => result.passed).length;
      setStderr("");
      setError("");
      setResults(terminalResults);
      setOutput(passed === terminalResults.length
        ? "همه‌ی دستورها با ترتیب درست نوشته شدند."
        : `${passed.toLocaleString("fa-IR")} از ${terminalResults.length.toLocaleString("fa-IR")} دستور درست است؛ موارد قرمز را اصلاح کن.`);
      return;
    }

    const worker = createWorker();
    const runId = activeRunRef.current + 1;
    activeRunRef.current = runId;

    setRunning(true);
    setOutput("");
    setStderr("");
    setError("");
    setResults(null);

    worker.postMessage({
      type: "run",
      runId,
      code,
      testCode: buildTestCode(selected.cases),
    });

    armTimeout(runtimeStatus === "ready" ? 10000 : 45000);
  };

  const resetCode = () => {
    setCode(selected.starterCode);
    setOutput("");
    setStderr("");
    setError("");
    setResults(null);
  };

  const passedCount = results?.filter((result) => result.passed).length ?? 0;
  const allPassed = results !== null && results.length > 0 && passedCount === results.length;

  return (
    <section id="code-space" className="scroll-mt-24 border-t-2 border-[#36445f] bg-[#0b1120] py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[700px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border-2 border-[#36445f] bg-[#241d40] px-3 py-1.5 text-xs font-black text-[#c5b8ff] shadow-[2px_2px_0_#02050c]" dir="ltr">
              <Code2 className="size-4" />
              CODE SPACE
            </div>
            <h2 className="text-[30px] font-black leading-[1.5] sm:text-[40px]">
              همین‌جا کد بزن؛ <span className="text-[#bdaaff]">همین‌جا اجرا کن.</span>
                        </h2>
            <p className="mt-3 text-[14px] font-medium leading-8 text-[#a8b3c7] sm:text-[16px]">
              کدت را بنویس، اجرا کن و با آزمون‌های خودکار بررسی کن. محیط واقعی پایتون داخل مرورگر خودت اجرا می‌شود؛ بدون نصب.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border-2 border-[#36445f] bg-[#141e31] p-3 shadow-[4px_4px_0_#02050c]">
            <span className="grid size-11 place-items-center rounded-xl bg-[#49c78e] text-[#0b1120]">
              <Terminal className="size-6" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#98a4b9]">۳۰ آزمون عملی</p>
              <p className="mt-0.5 text-lg font-black">۳ آزمون برای هر درس</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[270px_minmax(0,1fr)]">
          <aside className="rounded-[20px] border-2 border-[#36445f] bg-[#141e31] p-3 shadow-[5px_5px_0_#02050c]">
            <div className="flex items-center gap-2 px-2 pb-3 pt-1 text-[11px] font-black text-[#c2c9d6]">
              <BookOpen className="size-4 text-[#bdaaff]" />
              آزمون‌های هر درس
            </div>
            <label className="mb-3 block px-1">
              <span className="mb-1.5 block text-[8px] font-black text-[#71809b]">انتخاب درس</span>
              <select
                value={lessonFilter}
                onChange={(event) => chooseLesson(event.target.value)}
                className="w-full rounded-xl border-2 border-[#36445f] bg-[#101827] px-3 py-2.5 text-[10px] font-black text-[#c2c9d6] outline-none transition-colors focus:border-[#7557f6]"
              >
                <option value="all">همه‌ی درس‌ها · ۳۰ آزمون</option>
                {lessonOptions.map((exercise, index) => (
                  <option key={exercise.lessonId} value={exercise.lessonId}>
                    {(index + 1).toLocaleString("fa-IR")}. {exercise.lessonTitle} · ۳ آزمون
                  </option>
                ))}
              </select>
            </label>
            <div className="flex gap-2 overflow-x-auto pb-1 lg:max-h-[690px] lg:flex-col lg:overflow-y-auto lg:pl-1">
              {visibleExercises.map((exercise) => {
                const active = exercise.id === selectedId;
                const exerciseNumber = phaseOneExercises.findIndex((item) => item.id === exercise.id) + 1;
                return (
                  <button
                    key={exercise.id}
                    type="button"
                    onClick={() => selectExercise(exercise)}
                    className={`min-w-[230px] rounded-xl border-2 p-3 text-right transition-all lg:min-w-0 ${
                      active
                        ? "border-[#7557f6] bg-[#241d40] shadow-[3px_3px_0_#02050c]"
                        : "border-transparent bg-[#101827] hover:border-[#36445f]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-pixel text-[8px] text-[#71809b]" dir="ltr">{String(exerciseNumber).padStart(2, "0")}</span>
                      <span className={`rounded-md px-2 py-0.5 text-[8px] font-black ${levelStyles[exercise.level]}`}>
                        {exercise.level}
                      </span>
                    </div>
                    <p className="mt-2 text-[12px] font-black">{exercise.title}</p>
                    <p className="mt-1 text-[9px] font-bold text-[#8f9bb0]">{exercise.concept}</p>
                    <p className="mt-1.5 text-[8px] font-bold text-[#71809b]">
                      آزمون {exercise.examNumber.toLocaleString("fa-IR")} از ۳ · {exercise.lessonTitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </aside>

          <div className="min-w-0 overflow-hidden rounded-[22px] border-2 border-[#36445f] bg-[#141e31] shadow-[6px_6px_0_#02050c]">
            <div className="border-b-2 border-[#36445f] bg-[#182338] p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-md px-2.5 py-1 text-[9px] font-black ${levelStyles[selected.level]}`}>
                  {selected.level}
                </span>
                <span className="text-[10px] font-bold text-[#98a4b9]">{selected.concept}</span>
                <span className="rounded-md border border-[#36445f] px-2 py-1 text-[8px] font-black text-[#c5b8ff]">
                  {selected.lessonTitle} · آزمون {selected.examNumber.toLocaleString("fa-IR")} از ۳
                </span>
              </div>
              <h3 className="mt-3 text-[21px] font-black">{selected.title}</h3>
              <p className="mt-2 text-[12px] font-medium leading-7 text-[#b0b8c9]">{selected.prompt}</p>
              <details className="mt-3 rounded-xl border border-[#5a4b1c] bg-[#2b2513] px-3.5 py-2.5">
                <summary className="flex cursor-pointer items-center gap-2 text-[10px] font-black text-[#f3d663]">
                  <Lightbulb className="size-4" />
                  گیر کردی؟ یک راهنمایی بگیر
                </summary>
                <p className="pt-2 text-[11px] font-medium leading-6 text-[#e5cf82]">{selected.hint}</p>
              </details>
            </div>

            <div className="flex h-11 items-center justify-between border-b border-[#36445f] bg-[#101827] px-4" dir="ltr">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#ff8c76]" />
                <span className="size-2.5 rounded-full bg-[#ffd84d]" />
                <span className="size-2.5 rounded-full bg-[#49c78e]" />
                <span className="ml-2 font-mono text-[10px] font-bold text-[#9eabc4]">{selected.mode === "terminal" ? "terminal" : "main.py"}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 font-mono text-[8px] font-bold text-[#8f9bb0]">
                  <span className={`size-1.5 rounded-full ${selected.mode === "terminal" ? "bg-[#c5b8ff]" : runtimeStatus === "ready" ? "bg-[#49c78e]" : runtimeStatus === "loading" ? "animate-pulse bg-[#ffd84d]" : "bg-[#66738b]"}`} />
                  {selected.mode === "terminal" ? "TERMINAL" : runtimeStatus === "ready" ? "PYTHON READY" : runtimeStatus === "loading" ? "LOADING PYTHON" : "PYTHON 3"}
                </span>
                <button
                  type="button"
                  onClick={resetCode}
                  className="grid size-7 place-items-center rounded-md text-[#9eabc4] transition-colors hover:bg-[#202c41] hover:text-white"
                  title="بازنشانی کد"
                  aria-label="بازنشانی کد"
                >
                  <RotateCcw className="size-3.5" />
                </button>
              </div>
            </div>

            <div
              className="code-space-editor" dir="ltr"
              onKeyDown={(event) => {
                if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                  event.preventDefault();
                  runCode();
                }
              }}
            >
              <CodeMirror
                value={code}
                height="340px"
                theme={oneDark}
                extensions={selected.mode === "terminal" ? [] : extensions}
                onChange={setCode}
                basicSetup={{
                  lineNumbers: true,
                  foldGutter: false,
                  autocompletion: true,
                  highlightActiveLine: true,
                }}
              />
            </div>

            <div className="flex flex-col gap-3 border-t-2 border-[#36445f] bg-[#101827] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
              <button
                type="button"
                onClick={runCode}
                disabled={running}
                className="btn-press inline-flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-[#0b1120] bg-[#49c78e] px-6 text-[12px] font-black text-[#102a20] shadow-[3px_3px_0_#02050c] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {running ? <LoaderCircle className="size-4 animate-spin" /> : <Play className="size-4 fill-current" />}
                {running
                  ? (runtimeStatus === "loading" ? "آماده‌سازی پایتون..." : "در حال اجرا...")
                  : selected.mode === "terminal" ? "بررسی دستورها" : "اجرای کد"}
              </button>
              <span className="text-center text-[9px] font-bold text-[#7f8ba3]" dir="ltr">Ctrl / ⌘ + Enter to run</span>
            </div>

            <div className="grid border-t-2 border-[#36445f] xl:grid-cols-2">
              <div className="border-b-2 border-[#36445f] bg-[#090f1c] xl:border-b-0 xl:border-l-2">
                <div className="flex h-10 items-center justify-between border-b border-[#26334a] px-4" dir="ltr">
                  <span className="font-mono text-[9px] font-bold tracking-wider text-[#8995ac]">OUTPUT</span>
                  {running && <LoaderCircle className="size-3.5 animate-spin text-[#8cddf5]" />}
                </div>
                <div className="min-h-[150px] whitespace-pre-wrap p-4 font-mono text-[11px] leading-6" dir="auto">
                  {error ? (
                    <p className="text-[#ff9b86]">{error}</p>
                  ) : output || stderr ? (
                    <>
                      {output && <p className="text-[#8cddf5]">{output}</p>}
                      {stderr && <p className="mt-2 text-[#ffd84d]">{stderr}</p>}
                    </>
                  ) : (
                    <p className="text-[#56637b]">نتیجه اینجا ظاهر می‌شود...</p>
                  )}
                </div>
              </div>

              <div className="bg-[#101827]">
                <div className="flex h-10 items-center justify-between border-b border-[#26334a] px-4">
                  <span className="text-[9px] font-black text-[#9eabc4]">{selected.mode === "terminal" ? "بررسی دستورهای ترمینال" : "آزمون‌های خودکار"}</span>
                  {results && (
                    <span className={`text-[9px] font-black ${allPassed ? "text-[#68dda9]" : "text-[#ffad99]"}`}>
                      {passedCount.toLocaleString("fa-IR")} از {results.length.toLocaleString("fa-IR")} موفق
                    </span>
                  )}
                </div>
                <div className="min-h-[150px] space-y-2 p-3">
                  {selected.cases.map((testCase) => {
                    const result = results?.find((item) => item.name === testCase.name);
                    return (
                      <div key={testCase.name} className="rounded-lg border border-[#2b3951] bg-[#141e31] px-3 py-2">
                        <div className="flex items-center gap-2">
                          {!result ? (
                            <Circle className="size-3.5 shrink-0 text-[#56637b]" />
                          ) : result.passed ? (
                            <CheckCircle2 className="size-3.5 shrink-0 text-[#49c78e]" />
                          ) : (
                            <XCircle className="size-3.5 shrink-0 text-[#ff8c76]" />
                          )}
                          <span className={`text-[10px] font-bold ${result?.passed ? "text-[#c2c9d6]" : "text-[#98a4b9]"}`}>
                            {testCase.name}
                          </span>
                        </div>
                        {result && !result.passed && (
                          <p className="mr-5 mt-1.5 text-[9px] font-medium leading-5 text-[#ffad99]" dir="auto">
                            {result.error ? result.error : `نتیجه: ${result.actual} · انتظار: ${result.expected}`}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {allPassed && (
              <div className="flex flex-col items-center justify-between gap-3 border-t-2 border-[#36445f] bg-[#102b22] px-5 py-4 sm:flex-row">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-[#49c78e] text-[#0b1120]">
                    <Trophy className="size-5" />
                  </span>
                  <div>
                    <p className="text-[13px] font-black text-[#a8edcf]">آفرین! همه‌ی آزمون‌ها قبول شد.</p>
                    <p className="mt-1 text-[10px] font-bold text-[#76b899]">آزمون «{selected.title}» را با موفقیت تمام کردی.</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffd84d] px-3 py-2 text-[11px] font-black text-[#101626]">
                  <Sparkles className="size-4" />
                  +۲۰ XP
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2 text-[10px] font-medium leading-6 text-[#7f8ba3]">
          <Check className="mt-1 size-4 shrink-0 text-[#49c78e]" />
          کدهای پایتون به‌صورت ایزوله داخل مرورگر خودت اجرا می‌شوند. در آزمون‌های ترمینال فقط متن و ترتیب دستورها بررسی می‌شود؛ هیچ دستوری روی سیستم تو اجرا نمی‌شود.
        </div>
      </div>
    </section>
  );
}