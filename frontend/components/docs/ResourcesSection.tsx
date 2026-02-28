export function ResourcesSection() {
  return (
    <>
      <section id="discord" className="scroll-mt-24 mt-12">
        <div className="rounded-xl border border-white/10 bg-landing-card/80 px-6 py-5">
          <h2 className="text-xl font-bold text-accent-from mb-4">
            Discord Community
          </h2>
          <p className="text-white/70 text-sm max-w-2xl">
            Join the OmniGenAI Discord for support, updates, and community
            discussions. Link to be added.
          </p>
        </div>
      </section>
      <section id="available-models" className="scroll-mt-24 mt-12">
        <div className="rounded-xl border border-white/10 bg-landing-card/80 px-6 py-5">
          <h2 className="text-xl font-bold text-accent-from mb-4">
            Available Models
          </h2>
          <p className="text-white/70 text-sm max-w-2xl">
            See the Models API section for listing available models via{" "}
            <code className="text-white/90">GET /v1/models</code>.
          </p>
        </div>
      </section>
      <section id="pricing" className="scroll-mt-24 mt-12">
        <div className="rounded-xl border border-white/10 bg-landing-card/80 px-6 py-5">
          <h2 className="text-xl font-bold text-accent-from mb-4">Pricing</h2>
          <p className="text-white/70 text-sm mb-4 max-w-2xl">
            Usage-based pricing. See your dashboard for current plan and usage.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-white/80 border-collapse">
              <thead>
                <tr className="border-b border-white/20">
                  <th className="py-2 pr-4">Tier</th>
                  <th className="py-2 pr-4">Included</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-white/10">
                  <td className="py-2 pr-4">Starter</td>
                  <td className="py-2 pr-4">Pay as you go</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="py-2 pr-4">Pro</td>
                  <td className="py-2 pr-4">Volume discounts</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
