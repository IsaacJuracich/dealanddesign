"use client";

import { useState } from "react";

export default function WhyChooseUs() {
  const [activeTab, setActiveTab] = useState("Offering Memorandums");

  const tabs = [
    "Offering Memorandums",
    "Leasing Brochures",
    "Social Media",
    "Email Marketing",
  ];

  const services = {
    "Offering Memorandums": {
      title: "1. Offering Memorandums",
      description:
        "Professional, investor-ready materials built for commercial sales teams. We design complete OMs for all asset classes including retail, mixed-use, multifamily, office, industrial, and development sites.",
      deliveredWith: [
        "Elegant cover designs",
        "Property overview & investment summary",
        "Aerial maps + surrounding tenants",
        "High-quality photo layouts",
        "Floor plans & site plans",
        "Rent roll and financial tables",
        "Income & expense breakdowns",
        "Neighborhood insights",
        "Disclaimers & legal pages",
        "Broker contact pages",
      ],
      perfectFor: ["Investment Sales", "Capital Markets", "Ownership Groups"],
    },
    "Leasing Brochures": {
      title: "2. Leasing Brochures",
      description:
        "Clean, modern brochures built for marketing active availabilities across all commercial asset classes.",
      deliveredWith: [
        "Cover page & key highlights",
        "Space details and bullet-point feature sets",
        "Floor plans / test fits",
        "Neighborhood map",
        "Surrounding retailers / tenant mix",
        "Photos & render opportunities",
        "Contact information package",
      ],
      perfectFor: [
        "Retail Leasing",
        "Office Leasing",
        "Industrial Leasing",
        "Mixed-Use Leasing",
      ],
    },
    "Social Media": {
      title: "3. Social Media Content",
      description:
        "Ready-to-post graphics designed to elevate your listings and strengthen your brand across every platform.",
      deliveredWith: [
        "New Listing announcements",
        "Now Leasing / Now Selling",
        "Just Leased / Just Sold",
        "Property highlights and stats",
        "Area maps & neighboring tenants",
        "Team/broker spotlight templates",
        "Multi-image carousel layouts",
      ],
      deliveredWithLabel: "Post Types Include:",
      perfectFor: [
        "Brokers",
        "Ownership Groups",
        "Management Companies",
        "Teams",
      ],
    },
    "Email Marketing": {
      title: "4. Email Marketing Templates",
      description:
        "High-impact, mobile-optimized email layouts tailored for commercial real estate announcements.",
      deliveredWith: [
        "New exclusives",
        "Now available",
        "Price reductions",
        "Just closed / just leased announcements",
        "OM releases",
        "Portfolio marketing",
        "Broker/Team newsletters",
      ],
      deliveredWithLabel: "Templates Include:",
      features: [
        "Strong visual hierarchy",
        "Clean property callouts",
        "Map + highlights integration",
        "Clear CTA and contact block",
      ],
      perfectFor: [
        "Brokerage Email Blasts",
        "Investor Updates",
        "Ownership Communications",
      ],
    },
  };

  const activeService = services[activeTab as keyof typeof services];

  return (
    <section
      id="why-choose-us"
      className="container mx-auto px-4 py-16 md:py-24"
    >
      <div className="max-w-6xl mx-auto">
        <div className="md:flex md:items-end md:justify-between md:gap-4 mb-6">
          <div className="max-md:mb-5">
            <p className="text-[var(--green-primary)] text-sm font-semibold uppercase tracking-wide mb-3 md:mb-5">
              WHY CHOOSE US
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-3">
              Your Marketing Materials Matter - Here&apos;s Why
            </h2>
            <p className="max-w-lg text-gray-600">
              High-quality marketing materials aren&apos;t just an upgrade -
              they&apos;re a necessity in today&apos;s market. See how
              professional design makes all the difference.
            </p>
          </div>
          <button className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white px-8 py-4 rounded-full font-semibold transition-colors mt-4 md:mt-0 min-w-40">
            Try for free
          </button>
        </div>

        {/* Service Tabs */}
        <div className="bg-gray-100 inline-flex min-h-14 w-fit items-center gap-1 rounded-3xl p-1.5 flex-wrap justify-start mb-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full font-medium transition-all ${
                activeTab === tab
                  ? "bg-gray-900 text-white shadow-sm"
                  : "bg-transparent text-gray-700 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Service Card Content */}
        <div className="bg-white rounded-2xl md:rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
          {/* Header Section */}
          <div className="mb-10 pb-8 border-b border-gray-200">
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-5 leading-tight">
              {activeService.title}
            </h3>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl">
              {activeService.description}
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-12">
            {/* Left Column */}
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                {"deliveredWithLabel" in activeService
                  ? activeService.deliveredWithLabel
                  : "Delivered With:"}
              </h4>
              <ul className="space-y-3.5">
                {activeService.deliveredWith.map((item, index) => (
                  <li key={index} className="flex items-start group">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--green-primary)]/10 flex items-center justify-center mr-3 mt-0.5 group-hover:bg-[var(--green-primary)]/20 transition-colors">
                      <svg
                        className="w-3.5 h-3.5 text-[var(--green-primary)]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </span>
                    <span className="text-gray-700 text-base leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              {"features" in activeService && activeService.features && (
                <div className="mt-10 pt-8 border-t border-gray-200">
                  <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                    Features:
                  </h4>
                  <ul className="space-y-3.5">
                    {activeService.features.map(
                      (item: string, index: number) => (
                        <li key={index} className="flex items-start group">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--green-primary)]/10 flex items-center justify-center mr-3 mt-0.5 group-hover:bg-[var(--green-primary)]/20 transition-colors">
                            <svg
                              className="w-3.5 h-3.5 text-[var(--green-primary)]"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </span>
                          <span className="text-gray-700 text-base leading-relaxed">
                            {item}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Column */}
            <div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-6">
                Perfect For:
              </h4>
              <ul className="space-y-3.5">
                {activeService.perfectFor.map((item, index) => (
                  <li key={index} className="flex items-start group">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--green-primary)]/10 flex items-center justify-center mr-3 mt-0.5 group-hover:bg-[var(--green-primary)]/20 transition-colors">
                      <svg
                        className="w-3.5 h-3.5 text-[var(--green-primary)]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </span>
                    <span className="text-gray-700 text-base leading-relaxed font-medium">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
