"use client";

import { useState } from "react";
import {
  ArrowLeft,
  Binary,
  Blocks,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronLeft,
  Code2,
  Database,
  Flag,
  Rocket,
  TerminalSquare,
} from "lucide-react";

type Phase = {
  number: string;
  title: string;
  shortTitle: string;
  months: string;
  description: string;
  skills: string[];
  output: string;
  color: string;
  softColor: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
};

const phases: Phase[] = [
  {
    number: "۰۱",
    title: "مبانی پایتون",
    shortTitle: "شروع ماجراجویی",
    months: "ماه ۱ تا ۲",
    description: "از صفرِ مطلق شروع می‌کنی؛ منطق می‌سازی، با خطا رفیق می‌شی و عادت کدنویسی روزانه پیدا می‌کنی.",
    skills: ["متغیرها و شرط‌ها", "حلقه‌ها و توابع", "لیست و دیکشنری", "Git و ترمینال"],
    output: "۴ بازی و ابزار کوچک + شروع گیت‌هاب",
    color: "#7557f6",
    softColor: "#eee9ff",
    icon: TerminalSquare,
  },
  {
    number: "۰۲",
    title: "پایتون حرفه‌ای",
    shortTitle: "کدنویسی تمیز",
    months: "ماه ۳ تا ۴",
    description: "کدت را ساختاریافته و خوانا می‌کنی؛ با فایل‌ها کار می‌کنی و اولین اپلیکیشن واقعی‌ات را می‌سازی.",
    skills: ["OOP", "کار با JSON و CSV", "مدیریت خطا", "PEP 8 و Type Hint"],
    output: "پروژه ۱: اپلیکیشن مدیریت هزینه CLI",
    color: "#ef7e67",
    softColor: "#fff0eb",
    icon: Blocks,
  },
  {
    number: "۰۳",
    title: "مهندسی نرم‌افزار",
    shortTitle: "ابزارهای دنیای واقعی",
    months: "ماه ۵ تا ۷",
    description: "یاد می‌گیری مثل یک تیم نرم‌افزاری فکر کنی؛ دیتابیس، API، تست و وب را به هم وصل می‌کنی.",
    skills: ["SQL و SQLite", "FastAPI", "pytest", "HTTP و HTML/CSS"],
    output: "پروژه ۲: سرویس API متصل به دیتابیس",
    color: "#318fa8",
    softColor: "#e7f8fc",
    icon: Database,
  },
  {
    number: "۰۴",
    title: "علم داده و ریاضی AI",
    shortTitle: "کشف الگوها",
    months: "ماه ۸ تا ۱۰",
    description: "داده‌های خام را به بینش تبدیل می‌کنی و با زبان ریاضیِ پشت هوش مصنوعی آشنا می‌شوی.",
    skills: ["NumPy و Pandas", "آمار و احتمال", "جبر خطی", "Matplotlib و EDA"],
    output: "پروژه ۳: تحلیل کامل یک دیتاست واقعی",
    color: "#d39a13",
    softColor: "#fff8d9",
    icon: Binary,
  },
  {
    number: "۰۵",
    title: "یادگیری ماشین و AI",
    shortTitle: "ساختن چیزهای هوشمند",
    months: "ماه ۱۱ تا ۱۴",
    description: "مدل پیش‌بینی و اپلیکیشن هوشمند می‌سازی؛ از Scikit-learn تا RAG و انتشار پروژه روی وب.",
    skills: ["Scikit-learn", "PyTorch", "LLM و RAG", "Streamlit و Docker"],
    output: "پروژه ۴: اپلیکیشن AI با دموی آنلاین",
    color: "#8a5ce6",
    softColor: "#f2ebff",
    icon: BrainCircuit,
  },
  {
    number: "۰۶",
    title: "الگوریتم و مصاحبه",
    shortTitle: "آماده‌ی پرواز",
    months: "ماه ۱۵ تا ۱۸",
    description: "منطق الگوریتمی‌ات را تقویت می‌کنی، GitHub را مرتب می‌کنی و برای آزمون و مصاحبه آماده می‌شوی.",
    skills: ["Big-O و جست‌وجوی دودویی", "۳۰ تا ۵۰ مسئله", "آزمون منطق", "معرفی پروژه به آلمانی"],
    output: "پورتفولیوی نهایی + آمادگی مصاحبه",
    color: "#2c9b70",
    softColor: "#e7f8f0",
    icon: Rocket,
  },
];

export function Roadmap() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = phases[selectedIndex];
  const SelectedIcon = selected.icon;

  return (
    <section id="roadmap" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border-2 border-[#18223b] bg-[#e7f8f0] px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_#18223b]">
              <Flag className="size-4" />
              نقشه‌ی کامل مسیر
            </div>
            <h2 className="text-[31px] font-black leading-[1.4] tracking-normal sm:text-[42px]">
              یه نقشه. شش دنیا.
              <span className="text-[#7557f6]"> کلی مهارت.</span>
            </h2>
            <p className="mt-3 text-[15px] font-medium leading-8 text-[#626b7d] sm:text-[17px]">
              لازم نیست بین صدها آموزش پراکنده گم بشی. هر فاز، قدم‌های فاز قبلی را به یک مهارت تازه تبدیل می‌کند.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl border-2 border-[#18223b] bg-white p-3 shadow-[4px_4px_0_#18223b]">
            <span className="grid size-11 place-items-center rounded-xl bg-[#ffd84d]">
              <CalendarDays className="size-6" />
            </span>
            <div>
              <p className="text-xs font-bold text-[#737b8c]">از صفر تا آماده‌ی اپلای</p>
              <p className="mt-0.5 text-lg font-black">۱۸ ماه · روزی ۱ ساعت</p>
            </div>
          </div>
        </div>

        <div className="relative mt-11">
          <div className="absolute inset-x-[8%] top-[45px] hidden border-t-[3px] border-dashed border-[#b7b2c4] xl:block" aria-hidden="true" />
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              const active = selectedIndex === index;
              return (
                <button
                  key={phase.number}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  aria-pressed={active}
                  className={`group relative rounded-[19px] border-2 border-[#18223b] bg-white p-4 text-right transition-all duration-200 ${
                    active
                      ? "-translate-y-1 shadow-[5px_5px_0_#18223b]"
                      : "shadow-[3px_3px_0_#18223b] hover:-translate-y-1 hover:shadow-[5px_5px_0_#18223b]"
                  }`}
                  style={active ? { backgroundColor: phase.softColor } : undefined}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className="grid size-11 place-items-center rounded-xl border-2 border-[#18223b] bg-white transition-transform group-hover:-rotate-6"
                      style={{ color: phase.color }}
                    >
                      <Icon className="size-6" strokeWidth={2.2} />
                    </span>
                    <span className="font-pixel text-[12px] text-[#a1a3af]">{phase.number}</span>
                  </div>
                  <p className="mt-5 text-[10px] font-extrabold" style={{ color: phase.color }}>{phase.shortTitle}</p>
                  <h3 className="mt-1 text-[16px] font-black leading-7">{phase.title}</h3>
                  <p className="mt-2 text-[11px] font-bold text-[#7a8191]">{phase.months}</p>
                  {active && (
                    <span className="absolute -bottom-[9px] left-1/2 size-4 -translate-x-1/2 rotate-45 border-b-2 border-r-2 border-[#18223b] bg-inherit" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 overflow-hidden rounded-[24px] border-2 border-[#18223b] bg-white shadow-[6px_6px_0_#18223b]">
          <div className="h-2.5 border-b-2 border-[#18223b]" style={{ backgroundColor: selected.color }} />
          <div className="grid lg:grid-cols-[1.15fr_.85fr]">
            <div className="p-6 sm:p-8 lg:border-l-2 lg:border-[#18223b]">
              <div className="flex items-center gap-3">
                <span
                  className="grid size-12 place-items-center rounded-xl border-2 border-[#18223b]"
                  style={{ backgroundColor: selected.softColor, color: selected.color }}
                >
                  <SelectedIcon className="size-6" />
                </span>
                <div>
                  <p className="text-[11px] font-extrabold text-[#858b99]">فاز {selected.number} · {selected.months}</p>
                  <h3 className="mt-0.5 text-[22px] font-black">{selected.title}</h3>
                </div>
              </div>
              <p className="mt-5 max-w-[620px] text-[14px] font-medium leading-8 text-[#5e6779] sm:text-[15px]">
                {selected.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {selected.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#cfd2da] bg-[#fafaf8] px-3 py-1.5 text-[11px] font-extrabold text-[#424b5e]"
                    dir="auto"
                  >
                    <Code2 className="size-3.5" style={{ color: selected.color }} />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between bg-[#f8f6ef] p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-[12px] font-black">
                  <span className="grid size-7 place-items-center rounded-lg border-2 border-[#18223b] bg-[#ffd84d]">
                    <BriefcaseBusiness className="size-4" />
                  </span>
                  خروجی این فاز
                </div>
                <p className="mt-4 text-[17px] font-black leading-8">{selected.output}</p>
                <div className="mt-4 flex items-center gap-2 text-[11px] font-bold text-[#6b7280]">
                  <Check className="size-4 text-[#2c9b70]" strokeWidth={3} />
                  قابل اضافه‌کردن به رزومه و گیت‌هاب
                </div>
              </div>
              <a
                href="#start"
                className="mt-6 inline-flex items-center justify-between rounded-xl border-2 border-[#18223b] bg-white px-4 py-3 text-[12px] font-black transition-colors hover:bg-[#ffd84d]"
              >
                شروع از این مسیر
                <ChevronLeft className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-7 flex items-center justify-center gap-2 text-center text-[12px] font-bold text-[#737b8c]">
          <ArrowLeft className="size-4 rotate-90" />
          روی هر فاز بزن تا جزئیاتش را ببینی
        </div>
      </div>
    </section>
  );
}