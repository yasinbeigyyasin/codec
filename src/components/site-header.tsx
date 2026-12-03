"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Menu, Sparkles, X } from "lucide-react";

const navItems = [
  { label: "مسیر یادگیری", href: "/#roadmap" },
  { label: "تجربه یادگیری", href: "/#experience" },
  { label: "پروژه‌ها", href: "/#projects" },
  { label: "درباره مسیر", href: "/#about" },
];

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="کدک، صفحه اصلی">
      <span className="relative grid size-10 place-items-center rounded-[11px] border-2 border-[#36445f] bg-[#7557f6] text-white shadow-[3px_3px_0_#02050c] transition-transform group-hover:-rotate-3">
        <span className="font-pixel text-[10px] leading-none" dir="ltr">&lt;/&gt;</span>
        <span className="absolute -right-1 -top-1 size-2.5 border border-[#36445f] bg-[#ffd84d]" />
      </span>
      {!compact && (
        <span className="flex flex-col">
          <span className="text-[25px] font-black leading-none tracking-tight">کدک</span>
          <span className="font-pixel mt-1 text-[7px] leading-none text-[#8f9bb0]" dir="ltr">CODE YOUR FUTURE</span>
        </span>
      )}
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-[#36445f] bg-[#0b1120]/95 backdrop-blur-md">
      <div className="container-site flex h-[76px] items-center justify-between gap-5">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="منوی اصلی">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-bold text-[#b0b8c9] transition-colors hover:text-[#b8a7ff]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 sm:flex">
          <button className="px-3 py-2 text-sm font-extrabold transition-colors hover:text-[#b8a7ff]">
            ورود
          </button>
          <Link
            href="/learn/phase-1"
            className="btn-press inline-flex items-center gap-2 rounded-xl border-2 border-[#36445f] bg-[#ffd84d] px-4 py-2.5 text-sm font-black text-[#101626] shadow-[3px_3px_0_#02050c]"
          >
            شروع رایگان
            <ArrowLeft className="size-4" strokeWidth={2.5} />
          </Link>
        </div>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-xl border-2 border-[#36445f] bg-[#141e31] shadow-[3px_3px_0_#02050c] sm:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t-2 border-[#36445f] bg-[#0b1120] px-5 py-5 sm:hidden">
          <nav className="flex flex-col gap-1" aria-label="منوی موبایل">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-bold hover:bg-[#241d40]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-dashed border-[#36445f] pt-4">
              <button className="rounded-xl border-2 border-[#36445f] bg-[#141e31] px-4 py-2.5 text-sm font-extrabold">
                ورود
              </button>
              <Link
                href="/learn/phase-1"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#36445f] bg-[#ffd84d] px-4 py-2.5 text-sm font-black text-[#101626]"
              >
                <Sparkles className="size-4" />
                شروع رایگان
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}