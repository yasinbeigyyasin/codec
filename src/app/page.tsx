import { AboutAndCta } from "@/components/about-cta";
import { Hero } from "@/components/hero";
import { LessonPreview } from "@/components/lesson-preview";
import { Projects } from "@/components/projects";
import { Roadmap } from "@/components/roadmap";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Roadmap />
        <LessonPreview />
        <Projects />
        <AboutAndCta />
      </main>
      <SiteFooter />
    </>
  );
}