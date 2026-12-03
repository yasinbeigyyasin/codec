import {
  ArrowLeft,
  Bot,
  ChartNoAxesCombined,
  Database,
  FileCode2,
  FolderGit2,
  ScanSearch,
  Server,
  Sparkles,
  TerminalSquare,
} from "lucide-react";

const projects = [
  {
    number: "01",
    phase: "فاز دوم",
    title: "مدیریت هزینه با پایتون",
    description: "یک اپلیکیشن CLI ساختاریافته با OOP که هزینه‌ها را ثبت، جست‌وجو و در فایل ذخیره می‌کند.",
    tags: ["Python", "OOP", "JSON"],
    color: "#ff8c76",
    soft: "#33211d",
    icon: TerminalSquare,
    visual: "terminal",
  },
  {
    number: "02",
    phase: "فاز سوم",
    title: "ردیاب قیمت با API و دیتابیس",
    description: "داده را از یک API واقعی می‌گیرد، در SQLite ذخیره می‌کند و با FastAPI در اختیار کاربر می‌گذارد.",
    tags: ["FastAPI", "SQL", "pytest"],
    color: "#8cddf5",
    soft: "#142f38",
    icon: Server,
    visual: "api",
  },
  {
    number: "03",
    phase: "فاز چهارم",
    title: "کارآگاه داده‌های واقعی",
    description: "یک دیتاست کثیف را تمیز می‌کنی، سؤال‌های واقعی می‌پرسی و با نمودار به جواب می‌رسی.",
    tags: ["Pandas", "EDA", "Streamlit"],
    color: "#ffd84d",
    soft: "#332b13",
    icon: ChartNoAxesCombined,
    visual: "chart",
  },
  {
    number: "04",
    phase: "فاز پنجم",
    title: "دستیار هوشمند اسناد",
    description: "PDF را به یک گفت‌گوی هوشمند تبدیل کن؛ سؤالت را بپرس و جواب را دقیقاً از روی همان سند بگیر.",
    tags: ["LLM", "RAG", "Docker"],
    color: "#b6a2ff",
    soft: "#28203f",
    icon: Bot,
    visual: "ai",
  },
];

function ProjectVisual({ type }: { type: string }) {
  if (type === "terminal") {
    return (
      <div className="relative h-full min-h-[190px] overflow-hidden bg-[#ffb39f]" dir="ltr">
        <div className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 -rotate-3 rounded-xl border-2 border-[#36445f] bg-[#101827] shadow-[5px_5px_0_#02050c]">
          <div className="flex h-7 items-center gap-1.5 border-b border-[#45516c] px-3">
            <span className="size-2 rounded-full bg-[#ff8c76]" /><span className="size-2 rounded-full bg-[#ffd84d]" /><span className="size-2 rounded-full bg-[#49c78e]" />
            <span className="ml-auto font-mono text-[7px] text-[#9ca8bf]">expenses.py</span>
          </div>
          <div className="space-y-2.5 p-4 font-mono text-[9px]">
            <p><span className="text-[#c5b8ff]">class</span> <span className="text-[#8cddf5]">Expense</span><span className="text-white">:</span></p>
            <p className="pl-4 text-[#ffd84d]">amount = <span className="text-[#8cddf5]">24.50</span></p>
            <p className="pl-4 text-[#49c78e]">category = <span className="text-[#ffd84d]">&quot;Food&quot;</span></p>
            <p className="mt-3 rounded bg-[#49c78e] px-2 py-1 text-center font-bold text-[#18223b]">✓ Saved successfully</p>
          </div>
        </div>
        <FileCode2 className="absolute right-4 top-4 size-7 text-[#18223b]/45" />
      </div>
    );
  }

  if (type === "api") {
    return (
      <div className="relative h-full min-h-[190px] overflow-hidden bg-[#a8e7f7]" dir="ltr">
        <div className="absolute inset-5 rounded-xl border-2 border-dashed border-[#36445f]/30" />
        <div className="absolute left-6 top-6 flex items-center gap-2 rounded-lg border-2 border-[#36445f] bg-[#141e31] px-3 py-2 shadow-[3px_3px_0_#02050c]">
          <Database className="size-4" /><span className="font-mono text-[8px] font-bold">SQLite</span>
        </div>
        <div className="absolute bottom-6 right-6 flex items-center gap-2 rounded-lg border-2 border-[#36445f] bg-[#7557f6] px-3 py-2 text-white shadow-[3px_3px_0_#02050c]">
          <Server className="size-4" /><span className="font-mono text-[8px] font-bold">FastAPI</span>
        </div>
        <svg className="absolute inset-0 size-full" viewBox="0 0 300 190" fill="none" aria-hidden="true">
          <path d="M99 57C151 57 138 136 202 136" stroke="#18223b" strokeWidth="2" strokeDasharray="6 6" />
          <circle cx="151" cy="96" r="8" fill="#ffd84d" stroke="#18223b" strokeWidth="2" />
        </svg>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#36445f] bg-[#ffd84d] p-3 text-[#101626] shadow-[3px_3px_0_#02050c]">
          <ScanSearch className="size-6" />
        </div>
        <span className="absolute bottom-6 left-6 rounded-md border border-[#36445f] bg-[#141e31] px-2 py-1 font-mono text-[7px] font-bold">GET /prices · 200 OK</span>
      </div>
    );
  }

  if (type === "chart") {
    return (
      <div className="relative h-full min-h-[190px] overflow-hidden bg-[#ffe893]" dir="ltr">
        <div className="absolute inset-x-6 bottom-6 top-6 rounded-xl border-2 border-[#36445f] bg-[#141e31] p-4 shadow-[4px_4px_0_#02050c]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[8px] font-black">DATA_INSIGHTS</span>
            <ChartNoAxesCombined className="size-4" />
          </div>
          <div className="mt-4 flex h-[94px] items-end gap-2.5 border-b-2 border-l-2 border-[#36445f] px-2">
            {[35, 57, 44, 78, 64, 89].map((height, index) => (
              <div key={height} className="flex flex-1 items-end">
                <div
                  className="w-full rounded-t-sm border-2 border-b-0 border-[#36445f]"
                  style={{ height: `${height}%`, backgroundColor: index === 5 ? "#7557f6" : index % 2 ? "#49c78e" : "#ff8c76" }}
                />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[6px] text-[#98a4b9]"><span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span></div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[190px] overflow-hidden bg-[#c7b9ff]" dir="ltr">
      <div className="absolute left-6 top-6 w-[42%] rotate-[-5deg] rounded-lg border-2 border-[#36445f] bg-[#141e31] p-3 shadow-[3px_3px_0_#02050c]">
        <div className="flex items-center gap-2"><FileCode2 className="size-4 text-[#b6a2ff]" /><span className="font-mono text-[7px] font-bold">document.pdf</span></div>
        <div className="mt-3 space-y-1.5"><span className="block h-1.5 rounded bg-[#3a4760]" /><span className="block h-1.5 w-4/5 rounded bg-[#3a4760]" /><span className="block h-1.5 w-3/5 rounded bg-[#3a4760]" /></div>
      </div>
      <div className="absolute bottom-6 right-5 w-[65%] rounded-xl border-2 border-[#36445f] bg-[#101827] p-3.5 text-white shadow-[4px_4px_0_#02050c]">
        <div className="flex items-start gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#7557f6]"><Bot className="size-4" /></span>
          <div><p className="text-[8px] font-bold leading-4 text-[#e5e8f0]">Answer found in page 4!</p><p className="mt-1 text-[7px] text-[#9eabc4]">Source: document.pdf</p></div>
          <Sparkles className="ml-auto size-4 text-[#ffd84d]" />
        </div>
      </div>
      <div className="absolute right-8 top-8 rounded-full border-2 border-[#36445f] bg-[#ffd84d] px-3 py-1.5 font-mono text-[7px] font-black text-[#101626] shadow-[2px_2px_0_#02050c]">RAG · AI</div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-[#0b1120] py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border-2 border-[#36445f] bg-[#241d40] px-3 py-1.5 text-xs font-black text-[#c5b8ff] shadow-[2px_2px_0_#02050c]">
              <FolderGit2 className="size-4" />
              یاد بگیر، بساز، نشون بده
            </div>
            <h2 className="text-[31px] font-black leading-[1.45] tracking-normal sm:text-[42px]">
              چهار پروژه برای <span className="text-[#b6a2ff]">گیت‌هابِ تو</span>
            </h2>
            <p className="mt-3 text-[15px] font-medium leading-8 text-[#a8b3c7] sm:text-[16px]">
              فقط تمرین‌های پراکنده نمی‌سازی؛ قدم‌به‌قدم یک پورتفولیوی واقعی می‌سازی که می‌شود درباره‌اش صحبت کرد.
            </p>
          </div>
          <a href="#start" className="inline-flex shrink-0 items-center gap-2 self-start text-[13px] font-black text-[#bdaaff] hover:underline md:self-auto">
            ساختن اولین پروژه
            <ArrowLeft className="size-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project) => {
            const Icon = project.icon;
            return (
              <article
                key={project.number}
                className="group overflow-hidden rounded-[23px] border-2 border-[#36445f] bg-[#141e31] shadow-[5px_5px_0_#02050c] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="grid sm:grid-cols-[.9fr_1.1fr]">
                  <div className="relative min-h-[210px] overflow-hidden border-b-2 border-[#36445f] sm:border-b-0 sm:border-l-2">
                    <ProjectVisual type={project.visual} />
                    <span className="absolute bottom-3 left-3 rounded-md border border-[#36445f] bg-[#141e31]/90 px-2 py-1 font-pixel text-[8px]" dir="ltr">PROJECT {project.number}</span>
                  </div>
                  <div className="flex flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-10 place-items-center rounded-xl border-2 border-[#36445f]" style={{ backgroundColor: project.soft, color: project.color }}>
                        <Icon className="size-5" strokeWidth={2.3} />
                      </span>
                      <span className="rounded-full bg-[#202c41] px-2.5 py-1 text-[9px] font-extrabold text-[#a8b3c7]">{project.phase}</span>
                    </div>
                    <h3 className="mt-4 text-[19px] font-black leading-8">{project.title}</h3>
                    <p className="mt-2 flex-1 text-[12px] font-medium leading-7 text-[#a8b3c7]">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-md border border-[#36445f] bg-[#101827] px-2 py-1 font-mono text-[8px] font-bold text-[#b0b8c9]">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}