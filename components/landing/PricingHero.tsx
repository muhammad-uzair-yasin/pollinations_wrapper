export function PricingHero() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl sm:text-5xl font-bold text-center mb-4">
          Simple Pricing{" "}
          <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
            for Every Scale
          </span>
        </h1>
        <p className="text-lg text-white/80 text-center max-w-2xl mx-auto mb-2">
          From personal projects to enterprise solutions, find the perfect plan to
          power your AI applications.
        </p>
        <p className="text-sm text-white/60 text-center">
          Allowances reset daily at midnight UTC.
        </p>
      </div>
    </section>
  );
}
