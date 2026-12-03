import Link from "next/link";
import { ArrowLeft, Check, Flame, Play, Sparkles, Trophy } from "lucide-react";

const highlights = ["بدون پیش‌نیاز", "پروژه‌محور", "مخصوص آوسبیلدونگ IT"];

function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] pb-7 pt-4 lg:mx-0">
      <div className="absolute -inset-3 rotate-3 rounded-[30px] border-2 border-dashed border-[#7557f6]/45" aria-hidden="true" />
      <div className="absolute -left-4 -top-1 z-20 float-slow rounded-xl border-2 border-[#36445f] bg-[#ffd84d] px-3 py-2 text-[#101626] shadow-[3px_3px_0_#02050c] sm:-left-7">
        <div className="flex items-center gap-2">
          <Trophy className="size-5 fill-[#fff3b0]" strokeWidth={2.2} />
          <div>
            <p className="text-[10px] font-bold leading-none">اولین مرحله</p>
            <p className="mt-1 text-xs font-black leading-none">+۵۰ XP</p>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[24px] border-2 border-[#36445f] bg-[#a996ff] shadow-[8px_8px_0_#02050c]">
        <div className="flex h-11 items-center justify-between border-b-2 border-[#36445f] bg-[#101827] px-4 text-white" dir="ltr">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff8c76]" />
            <span className="size-2.5 rounded-full bg-[#ffd84d]" />
            <span className="size-2.5 rounded-full bg-[#49c78e]" />
          </div>
          <span className="font-pixel text-[7px] tracking-wider text-[#d8d2ff]">PYTHON_QUEST.EXE</span>
          <span className="w-10" />
        </div>

        <div className="relative aspect-[1.22/1] overflow-hidden">
          <svg
            viewBox="0 0 500 410"
            className="size-full"
            role="img"
            aria-label="رباتی بامزه که در جزیره‌ای شناور برنامه‌نویسی یاد می‌گیرد"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect width="500" height="410" fill="#aa98ff" />
            <g opacity=".22" fill="#18223b">
              {Array.from({ length: 9 }).map((_, row) =>
                Array.from({ length: 12 }).map((__, col) => (
                  <rect key={`${row}-${col}`} x={18 + col * 42} y={18 + row * 38} width="3" height="3" />
                )),
              )}
            </g>
            <rect x="57" y="60" width="76" height="18" fill="#fff" opacity=".85" />
            <rect x="72" y="45" width="44" height="15" fill="#fff" opacity=".85" />
            <rect x="354" y="92" width="84" height="17" fill="#fff" opacity=".75" />
            <rect x="375" y="76" width="40" height="16" fill="#fff" opacity=".75" />
            <rect x="391" y="35" width="50" height="50" fill="#ffd84d" />
            <rect x="383" y="43" width="66" height="34" fill="#ffd84d" />
            <g fill="#fff4b0">
              <rect x="402" y="46" width="8" height="8" />
              <rect x="418" y="46" width="8" height="8" />
              <rect x="402" y="62" width="30" height="6" />
            </g>
            <g className="blink" fill="#18223b">
              <rect x="123" y="118" width="6" height="18" />
              <rect x="114" y="127" width="24" height="6" />
              <rect x="330" y="164" width="6" height="18" />
              <rect x="321" y="173" width="24" height="6" />
            </g>
            <ellipse cx="253" cy="345" rx="178" ry="27" fill="#18223b" opacity=".18" />
            <path d="M94 304h315v34h-27v20h-44v17h-64v-15h-71v-19H94z" fill="#6546d9" />
            <path d="M94 304h315v29H94z" fill="#49c78e" />
            <path d="M111 304h279v11H111z" fill="#78dda9" />
            <g fill="#3a9e72">
              <rect x="130" y="333" width="24" height="18" />
              <rect x="300" y="340" width="33" height="20" />
              <rect x="366" y="320" width="22" height="15" />
            </g>
            <g>
              <rect x="174" y="153" width="133" height="108" fill="#18223b" />
              <rect x="165" y="161" width="151" height="88" fill="#18223b" />
              <rect x="179" y="165" width="123" height="83" fill="#f8f6ef" />
              <rect x="191" y="144" width="99" height="16" fill="#18223b" />
              <rect x="202" y="135" width="77" height="12" fill="#18223b" />
              <rect x="187" y="177" width="20" height="24" fill="#18223b" />
              <rect x="272" y="177" width="20" height="24" fill="#18223b" />
              <rect x="192" y="177" width="10" height="10" fill="#7557f6" />
              <rect x="277" y="177" width="10" height="10" fill="#7557f6" />
              <rect x="219" y="218" width="44" height="8" fill="#18223b" />
              <rect x="228" y="226" width="26" height="6" fill="#ff8c76" />
              <rect x="229" y="124" width="8" height="14" fill="#18223b" />
              <rect x="225" y="116" width="16" height="12" fill="#ffd84d" stroke="#18223b" strokeWidth="5" />
              <rect x="151" y="189" width="17" height="49" fill="#18223b" />
              <rect x="143" y="198" width="12" height="30" fill="#f8f6ef" />
              <rect x="310" y="189" width="17" height="49" fill="#18223b" />
              <rect x="323" y="198" width="12" height="30" fill="#f8f6ef" />
              <rect x="187" y="246" width="24" height="36" fill="#18223b" />
              <rect x="270" y="246" width="24" height="36" fill="#18223b" />
              <rect x="176" y="274" width="40" height="16" fill="#18223b" />
              <rect x="265" y="274" width="40" height="16" fill="#18223b" />
            </g>
            <g transform="translate(318 225) rotate(-7)">
              <rect width="126" height="83" fill="#18223b" />
              <rect x="6" y="6" width="114" height="71" fill="#202c49" />
              <rect x="15" y="18" width="47" height="6" fill="#ff8c76" />
              <rect x="24" y="32" width="72" height="6" fill="#8cddf5" />
              <rect x="24" y="46" width="53" height="6" fill="#ffd84d" />
              <rect x="15" y="60" width="29" height="6" fill="#49c78e" />
              <rect x="95" y="58" width="9" height="11" fill="#fff" className="blink" />
            </g>
            <g>
              <rect x="103" y="253" width="10" height="45" fill="#18223b" />
              <rect x="82" y="236" width="52" height="26" fill="#18223b" />
              <rect x="88" y="241" width="40" height="16" fill="#ffd84d" />
              <rect x="97" y="245" width="22" height="5" fill="#18223b" />
            </g>
          </svg>
        </div>
      </div>

      <div className="absolute -bottom-0 right-4 z-20 w-[245px] -rotate-2 rounded-xl border-2 border-[#36445f] bg-[#101827] p-3.5 text-white shadow-[4px_4px_0_#02050c] sm:right-8" dir="ltr">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-pixel text-[7px] text-[#8cddf5]">TRY IT!</span>
          <span className="flex items-center gap-1 rounded-md bg-[#49c78e] px-2 py-1 text-[9px] font-black text-[#18223b]">
            <Check className="size-3" strokeWidth={3} /> RUN
          </span>
        </div>
        <code className="font-mono text-[12px] font-bold">
          <span className="text-[#c5b8ff]">print</span>
          <span>(</span>
          <span className="text-[#ffd84d]">&quot;Hello, future!&quot;</span>
          <span>)</span>
          <span className="blink ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-[#8cddf5]" />
        </code>
      </div>

      <div className="absolute -bottom-1 left-0 z-20 float-delayed rounded-xl border-2 border-[#36445f] bg-[#141e31] px-3 py-2 shadow-[3px_3px_0_#02050c] sm:-left-4">
        <div className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-lg bg-[#3a2421]">
            <Flame className="size-5 fill-[#ff8c76] text-[#e86248]" />
          </span>
          <div>
            <p className="text-sm font-black leading-none">۷ روز</p>
            <p className="mt-1 text-[9px] font-bold text-[#98a4b9]">یادگیری پیاپی</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-[#36445f]">
      <div className="grid-paper absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="absolute -right-24 top-20 size-64 rounded-full bg-[#ffd84d]/10 blur-3xl" aria-hidden="true" />
      <div className="absolute -left-24 bottom-10 size-72 rounded-full bg-[#7557f6]/10 blur-3xl" aria-hidden="true" />

      <div className="container-site relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.04fr_.96fr] lg:gap-14 lg:py-24">
        <div className="relative z-10 text-center lg:text-right">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#36445f] bg-[#141e31] px-3.5 py-2 text-[11px] font-black shadow-[3px_3px_0_#02050c] sm:text-xs">
            <Sparkles className="size-4 fill-[#ffd84d] text-[#d59d00]" />
            یادگیری کدنویسی، این‌بار شبیه یک بازیه!
            <span className="rounded-md bg-[#282044] px-2 py-0.5 text-[10px] text-[#c5b8ff]" dir="ltr">BETA</span>
          </div>

          <h1 className="text-[40px] font-black leading-[1.28] tracking-normal text-[#f3f5f9] sm:text-[56px] lg:text-[62px]">
            از اولین خط کد
            <br />
            تا <span className="relative inline-block">
              <span className="relative z-10">استخدام در آلمان</span>
              <span className="absolute inset-x-[-5px] bottom-1 -z-0 h-[34%] -rotate-1 bg-[#ffd84d] sm:bottom-2" aria-hidden="true" />
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[590px] text-[16px] font-medium leading-8 text-[#a8b3c7] sm:text-[18px] sm:leading-9 lg:mx-0">
            یه مسیر مرحله‌به‌مرحله و کاملاً عملی؛ از پایتون و SQL تا هوش مصنوعی.
            با پروژه‌های واقعی مهارت بساز و برای آوسبیلدونگ IT آماده شو.
          </p>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              href="/learn/phase-1"
              className="btn-press inline-flex h-[54px] items-center justify-center gap-2 rounded-[15px] border-2 border-[#36445f] bg-[#7557f6] px-6 text-[15px] font-black text-white shadow-[5px_5px_0_#02050c] hover:bg-[#6849eb]"
            >
              <Sparkles className="size-5" />
              شروع فصل اول
              <ArrowLeft className="size-5" />
            </Link>
            <a
              href="#roadmap"
              className="btn-press inline-flex h-[54px] items-center justify-center gap-2 rounded-[15px] border-2 border-[#36445f] bg-[#141e31] px-6 text-[15px] font-black shadow-[5px_5px_0_#02050c]"
            >
              <span className="grid size-7 place-items-center rounded-full bg-[#282044]">
                <Play className="size-3.5 fill-[#7557f6] text-[#7557f6]" />
              </span>
              دیدن نقشه راه
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-start">
            {highlights.map((item) => (
              <span key={item} className="flex items-center gap-1.5 text-[12px] font-bold text-[#aab4c7]">
                <span className="grid size-[18px] place-items-center rounded-full border border-[#36445f] bg-[#49c78e] text-[#0b1120]">
                  <Check className="size-3" strokeWidth={3.5} />
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>

        <HeroIllustration />
      </div>

      <div className="relative border-t-2 border-[#36445f] bg-[#101827] py-3.5 text-white" dir="ltr">
        <div className="flex overflow-hidden">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((group) => (
              <div key={group} className="flex items-center">
                {["PYTHON", "SQL", "FASTAPI", "PANDAS", "MACHINE LEARNING", "GIT & GITHUB", "DOCKER", "AUSBILDUNG"].map((skill) => (
                  <span key={`${group}-${skill}`} className="flex items-center">
                    <span className="px-7 font-pixel text-[9px] tracking-wide text-[#f4f1ff] sm:text-[10px]">{skill}</span>
                    <span className="size-2 rotate-45 bg-[#ffd84d]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}