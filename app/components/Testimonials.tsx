"use client";

import { useState } from "react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      rating: 5,
      quote:
        "They are incredible at Deal&Design - the marketing materials are impressively professional, and the turnaround time is always quick. I would highly recommend them to any agent looking to elevate their listings.",
      name: "The Maison International Team",
      affiliation:
        "Boutique Luxury Team in NYC | Over 10,000 Transactions Closed",
      avatar: "/testimonials/1.webp",
    },
    {
      rating: 5,
      quote:
        "The OMs from Deal&Design were absolutely incredible. They captured our vision perfectly and elevated the entire presentation of the property. The process was smooth, fast, and exceeded expectations.",
      name: "Doorway NYC",
      affiliation: "Brooklyn-Based Boutique Brokerage",
      avatar: "/testimonials/2.webp",
    },
    {
      rating: 5,
      quote:
        "I have used Deal&Design for offering memorandums and leasing brochures. Their communication is excellent and turnaround times are faster than anyone else that I've used. Highly recommend.",
      name: "Cody Fielding",
      affiliation: "Development & Construction",
      avatar: "/testimonials/3.webp",
    },
    {
      rating: 5,
      quote:
        "Hands down the best marketing materials company we've worked with. Their turnaround time is incredibly fast and their customer service is unmatched. We've been blown away and plan to keep working with them moving forward.",
      name: "Justin Rubinstein Team",
      affiliation: "Top NYC Broker | Over $1B in Transactions Closed",
      avatar: "/testimonials/4.webp",
    },
    {
      rating: 5,
      quote:
        "I've been in real estate for over 18 years, and working with the Deal&Design team was a great experience. They were professional, communicative, and delivered exactly what they promised—on time and with excellent quality.",
      name: "Sam Ibrahim",
      affiliation: "The Sam Ibrahim Team, HL Residential",
      avatar: "/testimonials/5.webp",
    },
    {
      rating: 5,
      quote:
        "We used Deal&Design to create marketing materials for two listings for our team and will definitely be working with them again. The team was prompt, responsive, and delivered excellent quality.",
      name: "Josue Gonzalez",
      affiliation: "Real Estate Agent",
      avatar: "/testimonials/6.webp",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const progress = ((currentIndex + 1) / testimonials.length) * 100;

  return (
    <section
      id="testimonials"
      className="from-[var(--green-primary)]/10 to-[var(--green-primary)]/0 overflow-hidden bg-gradient-to-t pt-20 pb-10 md:pt-24 md:pb-16"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-8 max-w-4xl text-center md:mb-15">
          <h2 className="text-[var(--green-primary)] text-sm font-semibold uppercase tracking-wide mb-2">
            TESTIMONIALS
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 md:mb-8">
            See Why Thousands of Real Estate Professionals Trust Deal&Design
          </h3>

          {/* Trust Indicators */}
          <div className="mt-5 flex items-center justify-center gap-3 max-sm:flex-col md:mt-8">
            <div className="from-[var(--green-primary)]/10 to-white/10 inline-flex items-center justify-start gap-3 rounded-full bg-gradient-to-r p-2 text-left max-sm:w-64 sm:basis-69">
              <span className="text-white bg-[var(--green-primary)] inline-flex size-11 shrink-0 items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  className="inline-flex size-6 shrink-0 fill-none [&>*]:stroke-current"
                >
                  <g>
                    <g>
                      <g>
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="1.25"
                          d="M12.826 4.343 14 6.693c.159.325.584.633.942.7l2.125.35c1.358.225 1.675 1.208.7 2.192l-1.658 1.658c-.275.275-.434.817-.342 1.208l.475 2.05c.375 1.617-.492 2.25-1.917 1.4l-1.991-1.183c-.359-.217-.959-.217-1.317 0l-1.992 1.183c-1.425.842-2.291.217-1.916-1.4l.475-2.05c.091-.383-.067-.925-.342-1.208L5.584 9.935c-.975-.975-.659-1.959.7-2.192l2.125-.35c.358-.058.783-.375.941-.7l1.175-2.35c.625-1.275 1.659-1.275 2.3 0"
                        />
                      </g>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.25"
                        d="M6.667 4.168h-5"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.25"
                        d="M4.167 15.832h-2.5"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.25"
                        d="M2.5 10h-.833"
                      />
                    </g>
                  </g>
                </svg>
              </span>
              <p className="text-gray-700">
                Trusted by Top Real Estate Agents & Brokers
              </p>
            </div>
            <div className="from-[var(--green-primary)]/10 to-white/10 inline-flex items-center justify-start gap-3 rounded-full bg-gradient-to-r p-2 text-left max-sm:w-64 sm:basis-69">
              <span className="text-white bg-[var(--green-primary)] inline-flex size-11 shrink-0 items-center justify-center rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  className="inline-flex size-6 shrink-0 fill-none [&>*]:stroke-current"
                >
                  <g>
                    <g strokeWidth="1.25">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.125 13.75v1.75"
                      />
                      <path
                        strokeMiterlimit="10"
                        d="M5.959 18.332h8.333v-.833c0-.917-.75-1.667-1.666-1.667h-5c-.917 0-1.667.75-1.667 1.667v.833Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5.125 18.332h10"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 13.335A5.83 5.83 0 0 1 4.167 7.5v-2.5A3.33 3.33 0 0 1 7.5 1.668h5a3.33 3.33 0 0 1 3.334 3.333v2.5A5.83 5.83 0 0 1 10 13.335"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.558 9.708a4.05 4.05 0 0 1-1.608-1c-.75-.833-1.25-1.833-1.25-3 0-1.166.917-2.083 2.083-2.083h.542a3.1 3.1 0 0 0-.25 1.25v2.5c0 .833.175 1.617.483 2.333"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.441 9.708a4.05 4.05 0 0 0 1.609-1c.75-.833 1.25-1.833 1.25-3a2.063 2.063 0 0 0-2.084-2.083h-.541c.166.383.25.808.25 1.25v2.5c0 .833-.175 1.617-.484 2.333"
                      />
                    </g>
                  </g>
                </svg>
              </span>
              <p className="text-gray-700">
                100,000+ Marketing Materials Delivered & Counting
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial Carousel */}
        <div className="relative" role="region" aria-roledescription="carousel">
          <div className="overflow-visible">
            <div className="flex -ml-5 cursor-grab md:m-0">
              {testimonials.map((testimonial, index) => {
                const isActive = index === currentIndex;
                const offset = index - currentIndex;
                const translateX = offset * 100;

                return (
                  <div
                    key={index}
                    role="group"
                    aria-roledescription="slide"
                    className={`min-w-0 shrink-0 grow-0 pl-5 flex basis-full flex-col select-none md:basis-150 md:p-0 xl:basis-200 transition-transform duration-500 ${
                      isActive
                        ? "md:scale-100"
                        : "md:scale-90 lg:scale-85 opacity-60"
                    }`}
                    style={{
                      transform: `translate3d(${translateX * 3.6}px, 0px, 0px)`,
                    }}
                  >
                    <div className="bg-white text-gray-900 flex grow flex-col rounded-2xl px-5 py-8 max-md:min-h-70 md:rounded-3xl md:px-9 md:py-10">
                      {/* Star Rating */}
                      <div className="mb-5 flex items-center justify-center gap-1.5 md:mb-6">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <svg
                            key={i}
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 33 32"
                            className="inline-flex size-6 shrink-0 [&>*]:stroke-current fill-gray-900"
                          >
                            <g>
                              <path d="m16.5 0 4.514 9.787 10.703 1.269-7.913 7.317 2.1 10.571L16.5 23.68l-9.405 5.264 2.1-10.57-7.912-7.318 10.703-1.27z" />
                            </g>
                          </svg>
                        ))}
                      </div>

                      {/* Quote */}
                      <p className="mb-5 grow text-center text-base sm:text-xl md:mb-10 lg:text-2xl text-gray-700 leading-relaxed">
                        {testimonial.quote}
                      </p>

                      {/* Author */}
                      <div className="flex items-center gap-4 sm:mx-auto sm:max-w-80 sm:justify-center">
                        <span className="relative flex size-16 shrink-0 overflow-hidden rounded-full max-sm:size-12.5 bg-gray-200">
                          {testimonial.avatar ? (
                            <img
                              className="aspect-square size-full object-cover"
                              alt={testimonial.name}
                              src={testimonial.avatar}
                            />
                          ) : (
                            <span className="flex items-center justify-center size-full text-gray-600 font-bold text-lg">
                              {testimonial.name.charAt(0)}
                            </span>
                          )}
                        </span>
                        <div className="space-y-1">
                          <strong className="block font-medium text-gray-900">
                            {testimonial.name}
                          </strong>
                          <span className="text-sm font-normal opacity-60 text-gray-600">
                            {testimonial.affiliation}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-4 flex items-center justify-between gap-3 mx-auto max-w-4xl md:mt-15">
            <button
              onClick={prevSlide}
              className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white rounded-full size-11 md:size-13 flex items-center justify-center transition-colors disabled:opacity-50"
              aria-label="Previous slide"
            >
              <svg
                viewBox="0 0 25 24"
                xmlns="http://www.w3.org/2000/svg"
                className="inline-flex size-6 shrink-0 fill-none [&>*]:stroke-current max-xs:size-5"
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
                style={{ width: `${progress}%` }}
              />
            </div>
            <button
              onClick={nextSlide}
              className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white rounded-full size-11 md:size-13 flex items-center justify-center transition-colors disabled:opacity-50"
              aria-label="Next slide"
            >
              <svg
                viewBox="0 0 25 24"
                xmlns="http://www.w3.org/2000/svg"
                className="inline-flex size-6 shrink-0 -scale-x-100 fill-none [&>*]:stroke-current max-xs:size-5"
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
      </div>
    </section>
  );
}
