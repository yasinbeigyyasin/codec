import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource/press-start-2p";
import "./globals.css";

export const metadata: Metadata = {
  title: "کدک | از اولین خط کد تا استخدام در آلمان",
  description:
    "کدک یک مسیر آموزشی پروژه‌محور برای یادگیری برنامه‌نویسی، دیتا و هوش مصنوعی و آماده‌سازی برای آوسبیلدونگ آلمان است.",
  keywords: [
    "آموزش برنامه نویسی",
    "آوسبیلدونگ آلمان",
    "پایتون",
    "هوش مصنوعی",
    "یادگیری برنامه نویسی",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#f8f6ef] text-[#18223b]">
        {children}
      </body>
    </html>
  );
}