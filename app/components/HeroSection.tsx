"use client";

import { useState } from "react";

export default function HeroSection() {
  const [activeService, setActiveService] = useState("Offering Memorandums");

  const services = [
    "Offering Memorandums",
    "Leasing Brochures",
    "Social Media",
    "Email Marketing",
  ];

  return (
    <section id="home" className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-8">
        <p className="text-[var(--green-primary)] text-sm font-semibold uppercase tracking-wide mb-4">
          Because First Impressions Sell
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 max-w-4xl mx-auto">
          Real Estate Marketing Materials
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
          OMs, brochures, social media, and email marketing—done for you
        </p>
        <button className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors inline-flex items-center gap-3">
          <span>Get started</span>
          <span className="bg-white text-[var(--green-primary)] inline-flex size-11 shrink-0 items-center justify-center rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="inline-flex size-6 shrink-0 fill-none [&>*]:stroke-current"
            >
              <g>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M7 17 17 7m0 0H9m8 0v8"
                />
              </g>
            </svg>
          </span>
        </button>
      </div>
    </section>
  );
}
