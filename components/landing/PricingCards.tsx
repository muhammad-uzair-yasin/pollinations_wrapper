import Link from "next/link";

const CheckIcon = () => (
  <svg className="w-5 h-5 text-emerald-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/day",
    tokens: "10k tokens/day",
    rpm: "20 RPM",
    features: ["Get started in seconds", "No credit card required"],
    cta: "Get Started Free",
    ctaHref: "/dashboard",
    primary: true,
    badge: null,
  },
  {
    name: "Small",
    price: "$10",
    period: "/mo",
    tokens: "100k tokens/day",
    rpm: "30 RPM",
    features: ["Premium models", "Higher limits"],
    cta: "Upgrade Now",
    ctaHref: "#",
    primary: false,
    badge: null,
  },
  {
    name: "Basic",
    price: "$20",
    period: "/mo",
    tokens: "250k tokens/day",
    rpm: "50 RPM",
    features: ["Premium models", "Higher limits"],
    cta: "Upgrade Now",
    ctaHref: "#",
    primary: false,
    badge: null,
  },
  {
    name: "Plus",
    price: "$40",
    period: "/mo",
    tokens: "500k tokens/day",
    rpm: "80 RPM",
    features: ["Premium models", "Claude Guard"],
    cta: "Upgrade Now",
    ctaHref: "#",
    primary: false,
    badge: "MOST POPULAR",
  },
  {
    name: "Max",
    price: "$80",
    period: "/mo",
    tokens: "1M tokens/day",
    rpm: "100 RPM",
    features: ["All models", "Highest limits"],
    cta: "Upgrade Now",
    ctaHref: "#",
    primary: false,
    badge: null,
  },
  {
    name: "Enterprise",
    price: "Contact Us",
    period: "",
    tokens: "Custom limits",
    rpm: "Custom",
    features: ["Dedicated support", "SLA", "Custom integrations"],
    cta: "Contact Sales",
    ctaHref: "#",
    primary: false,
    badge: null,
  },
];

export function PricingCards() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="bg-landing-card border border-white/10 rounded-xl p-6 flex flex-col relative"
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-accent-from to-accent-to text-white">
                    {plan.badge}
                  </span>
                </div>
              )}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                <div className="mt-2 flex items-baseline">
                  <span className="text-2xl font-bold text-white">{plan.price}</span>
                  <span className="text-white/70 ml-1">{plan.period}</span>
                </div>
                <p className="text-sm text-white/70 mt-1">{plan.tokens}</p>
                <p className="text-sm text-white/70">{plan.rpm}</p>
              </div>
              <ul className="space-y-2 mb-6 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-white/80">
                    <CheckIcon />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.ctaHref}
                className={
                  plan.primary
                    ? "block w-full text-center font-medium py-2.5 px-4 rounded-lg bg-gradient-to-r from-accent-from to-accent-to text-white hover:opacity-90 transition-opacity"
                    : "block w-full text-center font-medium py-2.5 px-4 rounded-lg border border-white/20 text-white hover:bg-white/5 transition-colors"
                }
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
