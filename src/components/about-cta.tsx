import Link from "next/link";
import { ArrowLeft, CalendarCheck2, Check, Languages, MessageCircle, Sparkles, Sprout } from "lucide-react";

export function AboutAndCta() {
  return (
    <>
      <section id="about" className="scroll-mt-24 border-t-2 border-[#36445f] bg-[#0b1120] py-20 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-[680px] text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border-2 border-[#36445f] bg-[#32201d] px-3 py-1.5 text-xs font-black text-[#ffad99] shadow-[2px_2px_0_#02050c]">
              <Sprout className="size-4" />
              فقط برنامه‌نویسی کافی نیست
            </div>
            <h2 className="text-[30px] font-black leading-[1.5] tracking-normal sm:text-[40px]">
              دو عادتی که مسیرت را <span className="text-[#bdaaff]">واقعی می‌کنند</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-[24px] border-2 border-[#36445f] bg-[#182338] p-6 shadow-[6px_6px_0_#02050c] sm:p-8">
              <div className="absolute -left-8 -top-8 size-36 rounded-full border-[18px] border-white/20" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-5">
                <div>
                  <span className="inline-grid size-12 place-items-center rounded-xl border-2 border-[#36445f] bg-[#2d2918] text-[#ffd84d] shadow-[3px_3px_0_#02050c]">
                    <Languages className="size-6" />
                  </span>
                  <p className="mt-5 text-[11px] font-black text-[#f3c94f]">هم‌زمان با کدنویسی</p>
                  <h3 className="mt-1 text-[25px] font-black">آلمانی را جدی بگیر!</h3>
                </div>
                <div className="shrink-0 rotate-3 rounded-2xl border-2 border-[#36445f] bg-[#ffd84d] px-4 py-3 text-center text-[#101626] shadow-[4px_4px_0_#02050c]" dir="ltr">
                  <span className="font-pixel text-[25px]">B2</span>
                  <p className="mt-1 text-[8px] font-black tracking-widest">DEUTSCH</p>
                </div>
              </div>
              <p className="relative mt-4 max-w-[510px] text-[13px] font-bold leading-8 text-[#a8b3c7]">
                برای مصاحبه، ارتباط با کارآموزها و زندگی در آلمان به زبانت نیاز داری. هدف: رسیدن به B2، هم‌زمان با مسیر برنامه‌نویسی.
              </p>
              <div className="relative mt-5 flex items-center gap-3 rounded-xl border-2 border-[#36445f] bg-[#101827] p-3.5">
                <MessageCircle className="size-6 shrink-0 text-[#ffd84d]" />
                <div dir="ltr" className="text-left">
                  <p className="text-[12px] font-black">„Wie läuft dein Coding-Abenteuer?“</p>
                  <p className="mt-1 text-[9px] font-bold text-[#98a4b9]"> ماجراجویی کدنویسی‌ات چطور پیش می‌ره؟</p>
                </div>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[24px] border-2 border-[#36445f] bg-[#182338] p-6 shadow-[6px_6px_0_#02050c] sm:p-8">
              <div className="absolute -bottom-12 -left-12 size-44 rounded-full bg-[#7557f6]/15" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-5">
                <div>
                  <span className="inline-grid size-12 place-items-center rounded-xl border-2 border-[#36445f] bg-[#241d40] text-[#bdaaff] shadow-[3px_3px_0_#02050c]">
                    <CalendarCheck2 className="size-6" />
                  </span>
                  <p className="mt-5 text-[11px] font-black text-[#bdaaff]">استمرار &gt; زیاده‌روی</p>
                  <h3 className="mt-1 text-[25px] font-black">کم، اما هر روز!</h3>
                </div>
                <div className="shrink-0 -rotate-3 rounded-xl border-2 border-[#36445f] bg-[#7557f6] px-3 py-2 text-center text-white shadow-[3px_3px_0_#02050c]">
                  <p className="text-[22px] font-black leading-none">۱–۱.۵</p>
                  <p className="mt-1 text-[8px] font-bold">ساعت در روز</p>
                </div>
              </div>
              <p className="relative mt-4 max-w-[510px] text-[13px] font-bold leading-8 text-[#a8b3c7]">
                روزی یک قدم کوچک، بهتر از یک ماراتن خسته‌کننده در آخر هفته است. پیشرفتت را نگه دار و زنجیره‌ات را قطع نکن!
              </p>
              <div className="relative mt-5 grid grid-cols-7 gap-1.5 rounded-xl border-2 border-[#36445f] bg-[#101827] p-3" dir="rtl">
                {["ش", "ی", "د", "س", "چ", "پ", "ج"].map((day, index) => (
                  <div key={`${day}-${index}`} className="text-center">
                    <span className="text-[9px] font-black text-[#98a4b9]">{day}</span>
                    <span className={`mx-auto mt-1.5 grid size-7 place-items-center rounded-lg border border-[#36445f] ${
                      index < 5 ? "bg-[#49c78e] text-[#0b1120]" : index === 5 ? "bg-[#ffd84d] text-[#0b1120]" : "bg-[#141e31]"
                    }`}>
                      {index < 5 && <Check className="size-3.5" strokeWidth={3.5} />}
                      {index === 5 && <Sparkles className="size-3.5" />}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="start" className="scroll-mt-24 bg-[#0b1120] px-0 pb-20 pt-1 sm:pb-24">
        <div className="container-site">
          <div className="relative overflow-hidden rounded-[28px] border-2 border-[#36445f] bg-[#171a33] px-6 py-11 text-center text-white shadow-[8px_8px_0_#02050c] sm:px-10 sm:py-14">
            <div className="dot-pattern absolute inset-0 opacity-20" aria-hidden="true" />
            <div className="absolute -right-12 -top-12 size-44 rounded-full border-[22px] border-white/10" aria-hidden="true" />
            <div className="absolute -bottom-16 -left-10 size-52 rounded-full border-[24px] border-[#ffd84d]/20" aria-hidden="true" />
            <div className="absolute left-[8%] top-9 hidden rotate-12 sm:block">
              <Sparkles className="size-9 fill-[#ffd84d] text-[#ffd84d]" />
            </div>
            <div className="absolute bottom-9 right-[9%] hidden -rotate-12 sm:block">
              <span className="font-pixel text-[22px] text-[#8cddf5]">&lt;/&gt;</span>
            </div>

            <div className="relative mx-auto max-w-[690px]">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#36445f] bg-[#ffd84d] px-3.5 py-1.5 text-[11px] font-black text-[#18223b] shadow-[3px_3px_0_#02050c]">
                <Sparkles className="size-4" />
                مأموریت اول منتظرته
              </span>
              <h2 className="mt-6 text-[33px] font-black leading-[1.45] tracking-normal sm:text-[47px]">
                آماده‌ای آینده‌ات را
                <br />
                <span className="text-[#ffd84d]">خط‌به‌خط</span> بسازی؟
              </h2>
              <p className="mx-auto mt-4 max-w-[550px] text-[14px] font-medium leading-8 text-[#bbb5d6] sm:text-[16px]">
                لازم نیست از قبل چیزی بلد باشی. فقط کنجکاو باش و قدم اول را بردار؛ بقیه‌ی مسیر را با هم می‌رویم.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/learn/phase-1#code-space"
                  className="btn-press inline-flex h-[54px] items-center justify-center gap-2 rounded-[15px] border-2 border-[#36445f] bg-[#ffd84d] px-7 text-[14px] font-black text-[#18223b] shadow-[5px_5px_0_#02050c]"
                >
                  <Sparkles className="size-5" />
                  اولین کدم را می‌نویسم
                  <ArrowLeft className="size-5" />
                </Link>
                <a
                  href="#roadmap"
                  className="btn-press inline-flex h-[54px] items-center justify-center rounded-[15px] border-2 border-[#36445f] bg-[#141e31] px-7 text-[14px] font-black text-[#f3f5f9] shadow-[5px_5px_0_#02050c]"
                >
                  مرور دوباره‌ی مسیر
                </a>
              </div>
              <p className="mt-5 text-[10px] font-bold text-[#a7a1c2]">بدون نصب · بدون پیش‌نیاز · فقط با یک مرورگر</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}