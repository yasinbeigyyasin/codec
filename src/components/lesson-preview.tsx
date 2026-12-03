"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CirclePlay,
  Clock3,
  Code2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

const lessons = [
  { title: "اولین برنامه‌ات را بنویس", done: true },
  { title: "با متغیرها آشنا شو", done: true },
  { title: "خروجی بگیر و نتیجه را ببین", done: false },
];

export function LessonPreview() {
  const [ran, setRan] = useState(false);

  return (
    <section id="experience" className="relative scroll-mt-20 overflow-hidden border-y-2 border-[#36445f] bg-[#101827] py-20 sm:py-24">
      <div className="dot-pattern absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <div className="absolute -right-28 top-20 size-80 rounded-full bg-[#7557f6]/25 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-28 bottom-10 size-80 rounded-full bg-[#49c78e]/10 blur-3xl" aria-hidden="true" />

      <div className="container-site relative">
        <div className="mx-auto max-w-[720px] text-center text-white">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#66718c] bg-[#2b3857] px-3.5 py-1.5 text-[11px] font-extrabold text-[#dcd4ff]">
            <Zap className="size-4 fill-[#ffd84d] text-[#ffd84d]" />
            یادگیری با انجام دادن، نه فقط تماشا کردن
          </div>
          <h2 className="text-[30px] font-black leading-[1.45] tracking-normal sm:text-[40px]">
            هر درس، یک <span className="text-[#ffd84d]">مأموریت کوچیک</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[590px] text-[14px] font-medium leading-8 text-[#b9c1d3] sm:text-[16px]">
            کد را مستقیم اجرا کن، نتیجه را ببین و با هر قدم XP جمع کن. اینجا اشتباه کردن هم بخشی از بازیه!
          </p>
        </div>

        <div className="mt-11 overflow-hidden rounded-[24px] border-2 border-[#36445f] bg-[#0b1120] shadow-[8px_8px_0_#02050c]">
          <div className="flex h-[54px] items-center justify-between border-b-2 border-[#36445f] bg-[#141e31] px-4 sm:px-5" dir="ltr">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full border border-[#36445f] bg-[#ff8c76]" />
                <span className="size-2.5 rounded-full border border-[#36445f] bg-[#ffd84d]" />
                <span className="size-2.5 rounded-full border border-[#36445f] bg-[#49c78e]" />
              </div>
              <span className="hidden h-5 w-px bg-[#36445f] sm:block" />
              <span className="hidden font-mono text-[10px] font-bold text-[#7b8291] sm:block">codec / python / lesson-01</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-[#6b591d] bg-[#2f2813] px-3 py-1 text-[10px] font-black text-[#f3d663]" dir="rtl">
              <Sparkles className="size-3.5" />
              ۵۰ XP در انتظار توست
            </div>
          </div>

          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="border-b-2 border-[#36445f] bg-[#141e31] p-6 sm:p-8 lg:border-b-0 lg:border-l-2">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#241d40] px-2.5 py-1.5 text-[10px] font-black text-[#bdaaff]">
                  <Code2 className="size-3.5" />
                  پایتون · مرحله ۰۱
                </span>                <span className="flex items-center gap-1 text-[10px] font-bold text-[#8b91a0]">
                  <Clock3 className="size-3.5" />
                  ۵ دقیقه
                </span>
              </div>

              <h3 className="mt-5 text-[23px] font-black leading-[1.5]">مأموریت: سلامِ اول را بفرست!</h3>
              <p className="mt-2 text-[13px] font-medium leading-7 text-[#a8b3c7]">
                ربات کدک منتظره باهاش احوال‌پرسی کنی. کد مقابل را اجرا کن تا پیام خوش‌آمدگویی را ببینی.
              </p>

              <div className="mt-5 space-y-2.5">
                {lessons.map((lesson, index) => {
                  const completed = lesson.done || (ran && index === 2);
                  return (
                    <div
                      key={lesson.title}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-[11px] font-bold transition-colors ${
                        completed
                          ? "border-[#275b45] bg-[#102b22] text-[#8ce0ba]"
                          : "border-[#36445f] bg-[#101827] text-[#98a4b9]"
                      }`}
                    >
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                          completed ? "border-[#49c78e] bg-[#49c78e] text-[#0b1120]" : "border-[#4a5872] bg-[#141e31]"
                        }`}
                      >
                        {completed && <Check className="size-3" strokeWidth={3.5} />}
                      </span>
                      {lesson.title}
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex gap-2.5 rounded-xl border border-[#5a4b1c] bg-[#2b2513] p-3.5">
                <Lightbulb className="size-5 shrink-0 fill-[#ffd84d] text-[#ffd84d]" />
                <p className="text-[11px] font-bold leading-6 text-[#e5cf82]">
                  <span className="font-black">نکته:</span> تابع <code className="font-mono font-black" dir="ltr">print()</code> هر چیزی را داخل پرانتز بنویسی، روی صفحه نشان می‌دهد.
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-col bg-[#090f1c]" dir="ltr">
              <div className="flex h-11 items-center justify-between border-b border-[#35405a] bg-[#101827] px-4">
                <div className="flex items-center gap-2">
                  <Terminal className="size-4 text-[#8cddf5]" />
                  <span className="font-mono text-[11px] font-bold text-[#d9deea]">main.py</span>
                </div>
                <span className="rounded-md bg-[#303d5b] px-2 py-1 font-mono text-[8px] font-bold text-[#9eabc4]">PYTHON 3</span>
              </div>

              <div className="flex-1 px-4 py-6 font-mono text-[13px] leading-8 sm:px-7 sm:text-[15px]">
                <div className="flex">
                  <span className="w-8 select-none text-right text-[#536079]">1</span>
                  <code className="pl-5"><span className="text-[#c5b8ff]">name</span><span className="text-white"> = </span><span className="text-[#ffd84d]">&quot;Sara&quot;</span></code>
                </div>
                <div className="flex">
                  <span className="w-8 select-none text-right text-[#536079]">2</span>
                  <code className="pl-5"><span className="text-[#c5b8ff]">print</span><span className="text-white">(</span><span className="text-[#49c78e]">f&quot;Hello, </span><span className="text-[#8cddf5]">{`{name}`}</span><span className="text-[#49c78e]">!&quot;</span><span className="text-white">)</span></code>
                </div>
                <div className="flex">
                  <span className="w-8 select-none text-right text-[#536079]">3</span>
                  <code className="pl-5"><span className="blink inline-block h-[18px] w-2 translate-y-1 bg-[#8cddf5]" /></code>
                </div>
              </div>

              <div className="mx-4 mb-4 overflow-hidden rounded-xl border border-[#3b4761] bg-[#10182b] sm:mx-6 sm:mb-6">
                <div className="flex items-center justify-between border-b border-[#2d3850] px-4 py-2">
                  <span className="font-mono text-[9px] font-bold tracking-wider text-[#8995ac]">OUTPUT</span>
                  {ran && <CheckCircle2 className="size-4 text-[#49c78e]" />}
                </div>
                <div className="min-h-[58px] px-4 py-3 font-mono text-[12px]" aria-live="polite">
                  {ran ? (
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[#8cddf5]">Hello, Sara! <span className="ml-1">👋</span></p>
                      <span className="rounded-md bg-[#49c78e]/15 px-2 py-1 text-[9px] font-bold text-[#68dda9]">SUCCESS</span>
                    </div>
                  ) : (
                    <p className="text-[#56637b]">Click “Run code” to see the magic...</p>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#35405a] bg-[#101827] px-4 py-4 sm:px-6" dir="rtl">
                <button
                  type="button"
                  onClick={() => setRan(true)}
                  className="btn-press inline-flex items-center gap-2 rounded-xl border-2 border-[#10182b] bg-[#49c78e] px-5 py-2.5 text-[12px] font-black text-[#102a20] shadow-[3px_3px_0_#10182b]"
                >
                  {ran ? <RotateCcw className="size-4" /> : <CirclePlay className="size-4" />}
                  {ran ? "اجرای دوباره" : "اجرای کد"}
                </button>

                {ran ? (
                  <div className="flex items-center gap-2 rounded-lg bg-[#ffd84d] px-3 py-2 text-[11px] font-black text-[#18223b]">
                    <Sparkles className="size-4" />
                    آفرین! +۱۰ XP
                  </div>
                ) : (
                  <span className="hidden text-[10px] font-bold text-[#7f8ba3] sm:block">بدون نصب، مستقیم داخل مرورگر</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[18px] border-2 border-[#36445f] bg-[#141e31] px-5 py-4 text-white sm:flex-row sm:px-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-[#7557f6]">
              <Sparkles className="size-5" />
            </span>
            <div>
              <p className="text-[13px] font-black">این فقط یه نمونه‌ی کوچیکه!</p>
              <p className="mt-1 text-[10px] font-medium text-[#aeb8cc]">نسخه کامل، قدم‌به‌قدم کنارت میاد و پیشرفتت رو ذخیره می‌کنه.</p>
            </div>
          </div>
          <a href="#roadmap" className="inline-flex items-center gap-2 text-[12px] font-black text-[#ffd84d] hover:underline">
            ادامه‌ی مسیر را ببین
            <ArrowLeft className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}