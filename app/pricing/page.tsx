import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { PricingHero } from "@/components/landing/PricingHero";
import { PricingCards } from "@/components/landing/PricingCards";
import { PricingCTA } from "@/components/landing/PricingCTA";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-landing-bg text-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        <PricingHero />
        <PricingCards />
        <PricingCTA />
      </main>
      <Footer />
    </div>
  );
}
