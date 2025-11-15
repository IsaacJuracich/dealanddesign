"use client";

import { useState } from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How fast is your turnaround time?",
      answer:
        "We typically deliver completed projects within 18-24 hours. Rush orders can be accommodated for an additional fee.",
    },
    {
      question: "What if I need revisions?",
      answer:
        "We include up to 2 rounds of revisions with every project to ensure you're completely satisfied with the final result.",
    },
    {
      question: "Do I need to provide design direction for virtual staging?",
      answer:
        "Not at all! Our team of professional designers will create stunning, market-appropriate staging that showcases your property's potential. However, if you have specific preferences, we're happy to incorporate them.",
    },
    {
      question: "Do you offer photography services in my area?",
      answer:
        "We specialize in virtual staging and design services that work with any existing photos. If you need professional photography, we can recommend trusted partners in your area.",
    },
  ];

  return (
    <section id="faq" className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
            FAQ
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Got Questions? We&apos;ve Got Answers!
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openIndex === index ? "rotate-180" : ""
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
                {openIndex === index && (
                  <div className="px-6 pb-4 text-gray-600">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
