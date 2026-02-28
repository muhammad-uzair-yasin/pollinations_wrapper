import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { WhySection } from "@/components/landing/WhySection";
import { ThreeSteps } from "@/components/landing/ThreeSteps";
import { QuickStart } from "@/components/landing/QuickStart";
import { Footer } from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-landing-bg text-white">
      <Header />
      <main>
        <Hero />
        <WhySection />
        <ThreeSteps />
        <QuickStart />
        <Footer />
      </main>
    </div>
  );
}
