"use client";

import { useState } from "react";

const faqs: { question: string; answer: string }[] = [
  {
    question: "How does the daily token allowance work?",
    answer:
      "Your plan includes a daily token allowance that resets at midnight UTC. Tokens are consumed by API requests (chat, image, audio) according to the model and usage type.",
  },
  {
    question: "Can I upgrade my plan anytime?",
    answer:
      "Yes. You can upgrade your plan at any time from your dashboard or by opening a ticket in our Discord server. The new limits apply immediately.",
  },
  {
    question: "Can I downgrade my plan?",
    answer:
      "You can downgrade at the start of your next billing cycle. Until then, you keep your current plan benefits.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept major credit cards and, for Enterprise plans, invoicing and other arrangements. Payment is processed securely.",
  },
  {
    question: "Is there a free trial for paid plans?",
    answer:
      "We offer a Free tier so you can try the API without a credit card. Paid plans do not have a separate trial; you can upgrade when you need more capacity.",
  },
  {
    question: "What happens if I exceed my daily limit?",
    answer:
      "Requests beyond your daily allowance may be rate-limited or fail until the next reset. Upgrade your plan for higher limits.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Refund requests are considered on a case-by-case basis. Contact support or open a ticket in Discord for assistance.",
  },
];

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-16 pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl font-bold mb-2">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-accent-from to-accent-to bg-clip-text text-transparent">
            Questions
          </span>
        </h2>
        <p className="text-white/70 mb-8">
          Everything you need to know about NavyAI pricing.
        </p>
        <div className="space-y-2">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.question}
                className="bg-landing-card border border-white/10 rounded-lg overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full px-4 py-4 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-medium text-white pr-4">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-white/70 flex-shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-0">
                    <p className="text-sm text-white/80">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
