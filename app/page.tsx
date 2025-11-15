import Link from "next/link";
import HeroSection from "./components/HeroSection";
import ServicesSection from "./components/ServicesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900">Deal&Design</div>
            <nav className="hidden md:flex items-center space-x-6">
              <a
                href="#home"
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Home
              </a>
              <a
                href="#services"
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Services
              </a>
              <a
                href="#why-choose-us"
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Why choose us
              </a>
              <a
                href="#how-it-works"
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                How it works
              </a>
              <a
                href="#testimonials"
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#faq"
                className="text-gray-700 hover:text-gray-900 transition-colors"
              >
                FAQ
              </a>
            </nav>
            <button className="bg-[var(--green-primary)] hover:bg-[var(--green-primary-hover)] text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              Get started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Footer */}
      <footer className="bg-[var(--green-primary)] text-white mt-20 md:mt-24 max-sm:pb-16">
        <div className="container mx-auto px-4 flex justify-between gap-x-10 gap-y-15 pt-10 pb-10 max-lg:flex-wrap sm:pb-5">
          {/* Logo and Social */}
          <div className="shrink-0">
            <div>
              <Link
                href="/"
                className="relative mb-7 inline-flex aspect-[300/65] w-50 xl:mb-13 xl:w-75"
              >
                <span className="text-2xl xl:text-3xl font-bold">
                  Deal&Design
                </span>
              </Link>
            </div>
            <ul className="flex items-center gap-x-1">
              <li>
                <a
                  href="https://www.instagram.com/dealanddesign/"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 hover:bg-white/20 inline-flex size-13 items-center justify-center rounded-full transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="inline-flex shrink-0 fill-current [&>*]:stroke-current size-5"
                  >
                    <g clipPath="url(#a)">
                      <path d="M15 22.75H9c-5.43 0-7.75-2.32-7.75-7.75V9c0-5.43 2.32-7.75 7.75-7.75h6c5.43 0 7.75 2.32 7.75 7.75v6c0 5.43-2.32 7.75-7.75 7.75m-6-20C4.39 2.75 2.75 4.39 2.75 9v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25V9c0-4.61-1.64-6.25-6.25-6.25z" />
                      <path d="M12 16.25A4.26 4.26 0 0 1 7.75 12 4.26 4.26 0 0 1 12 7.75 4.26 4.26 0 0 1 16.25 12 4.26 4.26 0 0 1 12 16.25m0-7c-1.52 0-2.75 1.23-2.75 2.75s1.23 2.75 2.75 2.75 2.75-1.23 2.75-2.75S13.52 9.25 12 9.25M17 7.5c-.13 0-.26-.03-.38-.08q-.18-.075-.33-.21c-.09-.1-.17-.21-.22-.33A1 1 0 0 1 16 6.5c0-.13.02-.26.07-.38.06-.13.13-.23.22-.33.05-.04.1-.09.15-.12q.09-.06.18-.09a1.006 1.006 0 0 1 1.09.21c.09.1.16.2.21.33.05.12.08.25.08.38s-.03.26-.08.38q-.075.18-.21.33-.15.135-.33.21c-.12.05-.25.08-.38.08" />
                    </g>
                    <defs>
                      <clipPath id="a">
                        <path d="M0 0h24v24H0z" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span className="sr-only">Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/dealanddesign/"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 hover:bg-white/20 inline-flex size-13 items-center justify-center rounded-full transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    className="inline-flex shrink-0 fill-current [&>*]:stroke-none size-5"
                  >
                    <g>
                      <path
                        fillRule="evenodd"
                        d="M4.167 1.043a2.292 2.292 0 1 0 0 4.583 2.292 2.292 0 0 0 0-4.583M3.125 3.335a1.042 1.042 0 1 1 2.083 0 1.042 1.042 0 0 1-2.083 0m-1.25 3.333a.625.625 0 0 1 .625-.625h3.333a.625.625 0 0 1 .625.625v10.833a.625.625 0 0 1-.625.625H2.5a.625.625 0 0 1-.625-.625zm1.25.625v9.583h2.083V7.293zm4.583-.625a.625.625 0 0 1 .625-.625h3.334a.625.625 0 0 1 .625.625v.362l.362-.156a6.5 6.5 0 0 1 1.965-.496c2.313-.21 4.34 1.607 4.34 3.94v7.183a.625.625 0 0 1-.626.625H15a.624.624 0 0 1-.625-.625v-5.833a1.041 1.041 0 1 0-2.083 0v5.833a.625.625 0 0 1-.625.625H8.333a.625.625 0 0 1-.625-.625zm1.25.625v9.583h2.084v-5.208a2.292 2.292 0 1 1 4.583 0v5.208h2.083v-6.558c0-1.587-1.384-2.84-2.975-2.695a5.3 5.3 0 0 0-1.586.4l-1.234.53a.625.625 0 0 1-.871-.576v-.684z"
                        clipRule="evenodd"
                      />
                    </g>
                  </svg>
                  <span className="sr-only">LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/dealanddesign"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white/10 hover:bg-white/20 inline-flex size-13 items-center justify-center rounded-full transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    className="inline-flex shrink-0 fill-none [&>*]:stroke-current size-5"
                  >
                    <g>
                      <path d="M14.314 3.25h2.3l-5.025 5.719L17.5 16.75h-4.629l-3.625-4.72-4.148 4.72H2.796l5.375-6.116-5.67-7.384h4.745l3.278 4.314zm-.807 12.129h1.274L6.554 4.549H5.185z" />
                    </g>
                  </svg>
                  <span className="sr-only">Twitter</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation and Newsletter */}
          <div className="flex flex-col gap-y-15 max-lg:grow">
            <div className="grow gap-10 max-sm:grid max-sm:grid-cols-2 sm:flex sm:max-lg:justify-between xl:gap-x-17">
              {/* Navigation Column 1 */}
              <nav className="max-sm:order-2">
                <ul className="space-y-4">
                  <li>
                    <a
                      href="#home"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="#services"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      Services
                    </a>
                  </li>
                  <li>
                    <a
                      href="#why-choose-us"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      Why Choose Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#how-it-works"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#testimonials"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      Testimonials
                    </a>
                  </li>
                </ul>
              </nav>

              {/* Navigation Column 2 */}
              <nav className="max-sm:order-3">
                <ul className="space-y-4">
                  <li>
                    <a
                      href="#faq"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a
                      href="/privacy-policy"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/terms-of-service"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      Terms of Service
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:help@dealanddesign.com"
                      target="_blank"
                      className="text-white hover:text-white/60 transition-colors font-medium"
                    >
                      help@dealanddesign.com
                    </a>
                  </li>
                </ul>
              </nav>

              {/* Newsletter Form */}
              <form className="space-y-3 max-sm:order-1 max-sm:col-span-2 sm:basis-85">
                <p className="text-white/90">
                  Subscribe to our newsletter for the latest features, updates,
                  and opportunities.
                </p>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter Address"
                    className="bg-white/10 placeholder:text-white/50 focus:ring-white/50 focus:ring-[3px] text-white h-14 rounded-full border-0 py-2 pr-14 pl-5 text-lg font-normal w-full outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="text-[var(--green-primary)] bg-white hover:bg-white/80 rounded-full absolute top-1.5 right-2 size-11 flex items-center justify-center transition-colors"
                  >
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
                    <span className="sr-only">Subscribe</span>
                  </button>
                </div>
              </form>
            </div>
            <p className="text-white/50">
              © {new Date().getFullYear()} Deal&Design, Inc. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
