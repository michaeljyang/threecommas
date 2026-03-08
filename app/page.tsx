import Hero from "@/components/Hero";
import WhatWeDo from "@/components/WhatWeDo";
import MediaSection from "@/components/MediaSection";
import StudioSection from "@/components/StudioSection";
import TechnologySection from "@/components/TechnologySection";
import CasesSection from "@/components/CasesSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhatWeDo />
      <MediaSection />
      <StudioSection />
      <TechnologySection />
      <CasesSection />
      <CTASection />
      <Footer />
    </main>
  );
}
