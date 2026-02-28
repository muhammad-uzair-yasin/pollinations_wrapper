import Link from "next/link";

const cards = [
  {
    title: "Chat & Text",
    description:
      "Tokens are counted by input and output, with a multiplier per model. Your daily allowance is consumed based on these counts.",
    linkText: "Example: GPT-3.5-Turbo multiplier",
    href: "#",
  },
  {
    title: "Image",
    description: "Base cost of 5,000 tokens per image.",
    linkText: "DALL-E-3 - 5,000 tokens per image",
    href: "#",
    highlight: "5,000",
  },
  {
    title: "Audio",
    description: "Base cost of 5,000 tokens per request.",
    linkText: "Whisper - 5,000 tokens per request",
    href: "#",
    highlight: "5,000",
  },
];

function highlightToken(str: string, token: string | undefined) {
  if (!token) return str;
  const parts = str.split(token);
  if (parts.length < 2) return str;
  return (
    <>
      {parts[0]}
      <span className="text-accent-from font-medium">{token}</span>
      {parts[1]}
    </>
  );
}

export function TokenUsageSection() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-2">
          How{" "}
          <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
            Token Usage
          </span>{" "}
          Works
        </h2>
        <p className="text-white/70 mb-10">
          Understand how your daily allowance is consumed across different model
          types.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-landing-card border border-white/10 rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-3">
                {card.title}
              </h3>
              <p className="text-sm text-white/80 mb-4">
                {card.highlight
                  ? highlightToken(card.description, card.highlight)
                  : card.description}
              </p>
              <Link
                href={card.href}
                className="text-sm text-accent-from hover:text-accent-to transition-colors underline"
              >
                {card.linkText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
