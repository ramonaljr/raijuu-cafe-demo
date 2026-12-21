import { AppLocationsGallery } from "@/components/premium/app-locations-gallery";
import { DayInWords } from "@/components/premium/day-in-words";
import { HeroWorkspace } from "@/components/premium/hero-workspace";
import { HowMenu } from "@/components/premium/how-menu";
import { PassBuilder } from "@/components/premium/pass-builder";
import { PremiumNav } from "@/components/premium/premium-nav";
import { PremiumShell } from "@/components/premium/premium-shell";
import { ReviewsFaq } from "@/components/premium/reviews-faq";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroWorkspace />
        <DayInWords />
        <PassBuilder />
        <HowMenu />
        <AppLocationsGallery />
        <ReviewsFaq />
      </main>
      <SiteFooter tone="dark" />
    </PremiumShell>
  );
}
