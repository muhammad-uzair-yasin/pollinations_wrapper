import Link from "next/link";

export function PricingCTA() {
  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-white/90 mb-2">
          Ready to upgrade? Open a ticket in our{" "}
          <Link
            href="#"
            className="text-accent-from hover:text-accent-to transition-colors underline"
          >
            Discord server
          </Link>
          .
        </p>
        <p className="text-sm text-white/60">All prices are USD. No hidden fees.</p>
      </div>
    </section>
  );
}
