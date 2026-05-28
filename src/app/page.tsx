import { ContactSection } from "@/components/landing/contact-section";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { HeroSection } from "@/components/landing/hero-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[linear-gradient(180deg,#020617_0%,#09090b_42%,#020617_100%)]">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeatureGrid />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
