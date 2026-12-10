import rawData from "@/data/templates.json";
import type { SentrovaTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUs } from "@/components/sections/AboutUs";
import { Services } from "@/components/sections/Services";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Stats } from "@/components/sections/Stats";
import { Process } from "@/components/sections/Process";
import { Plans } from "@/components/sections/Plans";
import { Projects } from "@/components/sections/Projects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blogs } from "@/components/sections/Blogs";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export default function Home() {
  const templateData: SentrovaTemplateData = rawData;
  const sectionData = templateData?.categories?.CctvMaintenance?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.CctvHero1} />
      <AboutUs data={sectionData.AboutUs?.variants?.CctvAboutUs1} />
      <Services data={sectionData.Services?.variants?.CctvServices1} />
      <BeforeAfter data={sectionData.BeforeAfter?.variants?.CctvBeforeAfter1} />
      <Stats data={sectionData.Stats?.variants?.CctvStats1} />
      <Process data={sectionData.Process?.variants?.CctvProcess1} tone="tint" />
      <Plans data={sectionData.Plans?.variants?.CctvPlans1} tone="main" />
      <Projects data={sectionData.Projects?.variants?.CctvProjects1} tone="tint" />
      <WhyChooseUs data={sectionData.WhyChooseUs?.variants?.CctvWhyChooseUs1} />
      <Testimonials data={sectionData.Testimonials?.variants?.CctvTestimonials1} />
      <Blogs data={sectionData.Blogs?.variants?.CctvBlogs1} />
      <Faq data={sectionData.Faq?.variants?.CctvFaq1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.CctvCta1} />
    </main>
  );
}
