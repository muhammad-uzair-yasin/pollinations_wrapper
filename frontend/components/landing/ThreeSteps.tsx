import Link from "next/link";

const steps = [
  {
    step: 1,
    icon: "key",
    title: "Get Your Key",
    description:
      "Sign up - Choose a payment plan to get your API key. No credit card required to start.",
    button: "Sign Up Today",
    href: "/dashboard",
  },
  {
    step: 2,
    icon: "code",
    title: "Integrate",
    description:
      "Make your first API call in minutes. Our SDKs and examples make it easy.",
    button: "Explore Docs",
    href: "/docs",
  },
  {
    step: 3,
    icon: "rocket",
    title: "Deploy",
    description:
      "Ship your app with confidence. Our API is reliable, scalable, and secure.",
    button: "Get Started",
    href: "/dashboard",
  },
];

const stepIcons: Record<string, React.ReactNode> = {
  key: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
  ),
  code: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  ),
  rocket: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
  ),
};

export function ThreeSteps() {
  return (
    <section className="py-20 px-4 bg-landing-bg">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center">
          Three Steps to Ship
        </h2>
        <p className="text-white/70 text-center mt-3">
          Go from zero to production in under five minutes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {steps.map((s) => (
            <div
              key={s.step}
              className="bg-landing-card border border-white/10 rounded-xl p-6 flex flex-col"
            >
              <span className="text-xs font-semibold text-white/60 uppercase tracking-wider">
                Step {s.step}
              </span>
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center mt-4 mb-4"
                style={{ background: "linear-gradient(135deg, #5C6DFF 0%, #9B70FF 100%)" }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {stepIcons[s.icon]}
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white">{s.title}</h3>
              <p className="text-white/70 text-sm mt-2 flex-1">{s.description}</p>
              <Link
                href={s.href}
                className="mt-6 inline-flex justify-center text-sm font-medium text-white bg-landing-surface border border-white/10 rounded-lg px-4 py-2.5 hover:bg-white/10 transition-colors"
              >
                {s.button}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
