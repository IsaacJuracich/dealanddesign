export default function ServicesSection() {
  const services = [
    {
      number: "01",
      title: "Offering Memorandums",
      price: "Professional OMs",
      description:
        "Investor-ready materials built for commercial sales teams across all asset classes.",
      image: "OM",
    },
    {
      number: "02",
      title: "Leasing Brochures",
      price: "Modern brochures",
      description:
        "Clean, professional brochures for marketing active availabilities across all commercial asset classes.",
      image: "Brochure",
    },
    {
      number: "03",
      title: "Social Media",
      price: "Ready-to-post graphics",
      description:
        "Elevate your listings and strengthen your brand across every platform.",
      image: "Social",
    },
    {
      number: "04",
      title: "Email Marketing",
      price: "Mobile-optimized templates",
      description:
        "High-impact email layouts tailored for commercial real estate announcements.",
      image: "Email",
    },
  ];

  return (
    <section id="services" className="container mx-auto px-4 py-16 md:py-24">
      <div className="mb-10 md:flex md:items-end md:justify-between md:gap-4">
        <div className="max-md:mb-5">
          <h2 className="text-[var(--green-primary)] text-sm font-semibold uppercase tracking-wide mb-3 md:mb-5">
            OUR SERVICES
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 md:mb-3">
            Get Started in a Matter of Seconds
          </h3>
          <p className="max-w-lg text-gray-600">
            Upload your requirements, select your preferences, and we'll handle
            the rest - delivering high-quality results fast.
          </p>
        </div>
        <button className="border border-[var(--green-primary)] text-[var(--green-primary)] hover:bg-[var(--green-primary)] hover:text-white px-8 py-4 rounded-full font-semibold transition-colors mt-4 md:mt-0">
          Explore more
        </button>
      </div>

      <ul className="space-y-0">
        {services.map((service, index) => (
          <li
            key={index}
            className="border-t border-gray-200 pt-6 pb-8 first:border-t flex flex-col md:flex-row md:items-center md:justify-between md:gap-10 md:px-5 md:py-10 hover:bg-gray-50/50 transition-colors"
          >
            <div className="flex gap-6 max-md:flex-col md:basis-140 md:items-center">
              <div className="text-3xl md:text-5xl font-bold text-gray-300 leading-tight md:basis-40 md:p-2.5">
                {service.number}
              </div>
              <div className="relative aspect-[1.5/1] w-full md:w-48 h-48 shrink-0 overflow-hidden rounded-2xl bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-sm">{service.image}</span>
              </div>
            </div>
            <div className="flex justify-between gap-4 md:basis-160 md:items-center mt-6 md:mt-0">
              <div className="space-y-2 md:space-y-4">
                <h4 className="text-2xl md:text-3xl font-medium text-gray-900">
                  {service.title}
                  <br />
                  <span className="text-xl md:text-2xl text-gray-600">
                    {service.price}
                  </span>
                </h4>
                <p className="max-w-md text-gray-600">{service.description}</p>
              </div>
              <div>
                <button className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white size-16 rounded-full flex items-center justify-center transition-colors">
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
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
