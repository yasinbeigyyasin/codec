import type { Metadata } from "next";
import { CodeSpace } from "@/components/code-space";
import { PhaseOneCourse } from "@/components/phase-one-course";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "فصل اول: مبانی پایتون | کدک",
  description:
    "فصل اول کدک را با درس‌های قدم‌به‌قدم پایتون، مثال‌های متعدد با خروجی، ۳۰ آزمون عملی و Code Space داخل مرورگر یاد بگیر.",
};

export default function PhaseOnePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PhaseOneCourse />
        <CodeSpace />
      </main>
      <SiteFooter />
    </>
  );
}