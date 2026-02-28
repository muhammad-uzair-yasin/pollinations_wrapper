import Link from "next/link";

export function ResourcesSection() {
  return (
    <>
      <section id="discord" className="scroll-mt-24 mt-12">
        <h2 className="text-xl font-bold text-accent-from mb-2">Discord Community</h2>
        <p className="text-white/70 text-sm mb-4 max-w-2xl">
          Join the OmniGenAI Discord for support, updates, and community discussion.
        </p>
        <Link
          href="#discord"
          className="text-accent-from hover:underline text-sm"
        >
          Discord Community →
        </Link>
      </section>

      <section id="available-models" className="scroll-mt-24 mt-12">
        <h2 className="text-xl font-bold text-accent-from mb-2">Available Models</h2>
        <p className="text-white/70 text-sm mb-4 max-w-2xl">
          Browse the list of available models for chat, embeddings, and other tasks.
        </p>
        <Link
          href="#models"
          className="text-accent-from hover:underline text-sm"
        >
          View models →
        </Link>
      </section>

      <section id="pricing" className="scroll-mt-24 mt-12">
        <h2 className="text-xl font-bold text-accent-from mb-2">Pricing</h2>
        <p className="text-white/70 text-sm mb-4 max-w-2xl">
          API pricing is based on usage. Check the dashboard for current rates and limits.
        </p>
        <div className="overflow-x-auto rounded-lg border border-white/10 max-w-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-landing-surface">
                <th className="text-left py-3 px-4 font-medium text-white/90">Resource</th>
                <th className="text-left py-3 px-4 font-medium text-white/90">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/5">
                <td className="py-2.5 px-4 text-white/90">Chat / Text</td>
                <td className="py-2.5 px-4 text-white/70">Per token</td>
              </tr>
              <tr className="border-b border-white/5 bg-white/5">
                <td className="py-2.5 px-4 text-white/90">Images</td>
                <td className="py-2.5 px-4 text-white/70">Per image</td>
              </tr>
              <tr className="border-b border-white/5">
                <td className="py-2.5 px-4 text-white/90">Audio</td>
                <td className="py-2.5 px-4 text-white/70">Per minute</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
