import { HeroWorkspace } from "@/components/premium/hero-workspace";
import { HowMenu } from "@/components/premium/how-menu";
import { PassBuilder } from "@/components/premium/pass-builder";
import { PremiumNav } from "@/components/premium/premium-nav";
import { PremiumShell } from "@/components/premium/premium-shell";
import { ReviewsFaq } from "@/components/premium/reviews-faq";
import { SpacesPan } from "@/components/premium/spaces-pan";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroWorkspace />
        <PassBuilder />
        <HowMenu />
        <SpacesPan />
        <ReviewsFaq />
      </main>
      <SiteFooter tone="dark" />
    </PremiumShell>
  );
}
