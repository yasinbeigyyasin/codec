import Link from "next/link";
import { GitBranch, Heart, MapPin } from "lucide-react";
import { Logo } from "./site-header";

const footerLinks = [
  { label: "نقشه راه", href: "/#roadmap" },
  { label: "تجربه یادگیری", href: "/#experience" },
  { label: "پروژه‌ها", href: "/#projects" },
  { label: "زبان و استمرار", href: "/#about" },
];

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#36445f] bg-[#101827] text-white">
      <div className="container-site py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="[&_span]:text-white">
              <Logo />
            </div>
            <p className="mt-4 max-w-[360px] text-[12px] font-medium leading-7 text-[#aeb8cc]">
              از اولین خط کد تا ساختن آینده‌ای که دوستش داری. آموزش برنامه‌نویسی پروژه‌محور، قدم‌به‌قدم و فارسی.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="لینک‌های پابرگ">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-[12px] font-bold text-[#d8deea] transition-colors hover:text-[#ffd84d]">
                {link.label}
              </Link>
            ))}
            <a
              href="https://github.com/yasinbeigyyasin/codec"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#d8deea] transition-colors hover:text-[#ffd84d]"
            >
              <GitBranch className="size-4" />
              گیت‌هاب پروژه
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-[#3a4661] pt-5 text-[10px] font-medium text-[#8f9bb2] sm:flex-row sm:items-center sm:justify-between">
          <p>© ۲۰۲۶ کدک · ساخته‌شده برای آینده‌سازها</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" /> از ایران، برای آینده‌ای بدون مرز</span>
            <span className="inline-flex items-center gap-1.5">ساخته‌شده با <Heart className="size-3.5 fill-[#ff8c76] text-[#ff8c76]" /> و کلی کنجکاوی</span>
          </div>
        </div>
      </div>
    </footer>
  );
}