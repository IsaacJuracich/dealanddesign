"use client";

import { useState } from "react";

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: "[1]",
      title: "Submit Your Request",
      description:
        "Tell us about your property and marketing needs. Share your property details, target audience, and any specific requirements.",
    },
    {
      number: "[2]",
      title: "We Design & Create",
      description:
        "Our team designs professional marketing materials tailored to your property and brand. We handle all the creative work.",
    },
    {
      number: "[3]",
      title: "Review & Finalize",
      description:
        "Receive your materials and review. We include revisions to ensure everything meets your standards before final delivery.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="container mx-auto px-4 py-16 md:py-24"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between max-md:flex-col md:items-center mb-8">
          <div className="max-md:mb-5">
            <strong className="text-[var(--green-primary)] text-sm font-semibold uppercase tracking-wide">
              {steps[activeStep].number} Step-by-Step Process
            </strong>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mt-3 md:mt-5 mb-4 md:mb-6">
              {steps[activeStep].title}
            </h3>
            <p className="max-w-lg text-gray-600">
              {steps[activeStep].description}
            </p>
          </div>
          <div className="relative aspect-[60/44] w-full md:w-96 bg-gray-200 rounded-2xl flex items-center justify-center">
            <span className="text-gray-400 text-sm">
              Step {activeStep + 1} illustration
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 md:mt-6">
          <button
            onClick={() =>
              setActiveStep(activeStep > 0 ? activeStep - 1 : steps.length - 1)
            }
            className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white rounded-full size-11 md:size-13 flex items-center justify-center transition-colors"
          >
            <svg
              viewBox="0 0 25 24"
              xmlns="http://www.w3.org/2000/svg"
              className="inline-flex size-6 shrink-0 fill-none [&>*]:stroke-current"
            >
              <g>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M19.5 12h-14m0 0 6 6m-6-6 6-6"
                />
              </g>
            </svg>
          </button>
          <div className="bg-gray-200 relative h-1 grow rounded-full">
            <div
              className="bg-[var(--green-primary)] absolute top-0 left-0 h-1 rounded-full transition-[width]"
              style={{
                width: `${((activeStep + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
          <button
            onClick={() =>
              setActiveStep(activeStep < steps.length - 1 ? activeStep + 1 : 0)
            }
            className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white rounded-full size-11 md:size-13 flex items-center justify-center transition-colors"
          >
            <svg
              viewBox="0 0 25 24"
              xmlns="http://www.w3.org/2000/svg"
              className="inline-flex size-6 shrink-0 -scale-x-100 fill-none [&>*]:stroke-current"
            >
              <g>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M19.5 12h-14m0 0 6 6m-6-6 6-6"
                />
              </g>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
