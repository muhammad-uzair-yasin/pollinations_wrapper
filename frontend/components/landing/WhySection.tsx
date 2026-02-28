import { WhyCard } from "./WhyCard";

const features = [
  {
    icon: "unified",
    title: "Unified AI",
    description:
      "Access all the best LLMs, diffusion, and other generative models from a single API.",
  },
  {
    icon: "security",
    title: "Enterprise Security",
    description:
      "Dedicated infrastructure, SOC2 compliance, data encryption, and robust access controls.",
  },
  {
    icon: "analytics",
    title: "Usage Analytics",
    description:
      "Detailed usage dashboards, cost tracking, and easy export to BI tools.",
  },
  {
    icon: "pricing",
    title: "Simple Pricing",
    description:
      "Pay-as-you-go pricing, no vendor lock-in, and volume discounts for larger users.",
  },
  {
    icon: "failover",
    title: "Auto-failover",
    description:
      "Built-in redundancy across multiple providers to ensure always-on API access.",
  },
  {
    icon: "support",
    title: "24/7 Support",
    description:
      "Dedicated support team and enterprise SLAs for mission-critical apps.",
  },
];

export function WhySection() {
  return (
    <section className="py-20 px-4 bg-landing-bg">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center">
          Why OmniGenAI
        </h2>
        <p className="text-white/70 text-center mt-3 max-w-xl mx-auto">
          The API for Next-Generation AI Models
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {features.map((f) => (
            <WhyCard key={f.title} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
