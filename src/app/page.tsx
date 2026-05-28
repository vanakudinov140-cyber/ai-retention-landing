import { FeatureGrid } from "@/components/landing/feature-grid";
import { HeroSection } from "@/components/landing/hero-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";

export default function Home() {
  return (
    <div className="min-h-screen overflow-hidden bg-[linear-gradient(180deg,#020617_0%,#050816_38%,#020617_100%)]">
      <SiteHeader />
      <main>
        <HeroSection />
        <FeatureGrid />
        <PricingSection />
      </main>
      <SiteFooter />
    </div>
  );
}
