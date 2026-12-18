import { Link } from 'react-router-dom';
import { industries } from '../data/industries';

export default function IndustriesWeServe() {
  const marqueeItems = [...industries, ...industries];

  return (
    <section
      aria-label="Industries We Serve"
      className="overflow-hidden border-t border-white/10 bg-[#163828] py-14 font-['Manrope',sans-serif] sm:py-16 lg:py-20"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[3px] w-8 bg-[#E66400]" />
            <span className="text-[12px] font-bold tracking-[0.16em] text-[#FF8C38] uppercase sm:text-[13px]">
              Sectors &amp; Applications
            </span>
            <span className="h-[3px] w-8 bg-[#E66400]" />
          </div>

          <h2 className="font-['Oswald',sans-serif] text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[1.02] font-bold tracking-[0.01em] text-[#F4F2EC] uppercase">
            INDUSTRIES WE SERVE
          </h2>

          <p className="mt-3 text-[16px] font-semibold text-white/95 sm:text-[18px]">
            Delivering Precision Stainless Steel Solutions Across Diverse Industries
          </p>

          <p className="mt-2.5 text-[14px] leading-[1.7] text-stone-200 sm:text-[16px]">
            Our stainless steel fabrication, architectural railings, and structural engineering
            capabilities support demanding residential, commercial, and public infrastructure
            projects.
          </p>
        </div>
      </div>

      {/* Continuous Infinite Right-to-Left Marquee */}
      <div className="industries-marquee-wrapper w-full overflow-hidden">
        <div className="industries-marquee-track flex w-max">
          {marqueeItems.map((industry, index) => (
            <div
              key={`${industry.id}-${index}`}
              className="pr-4 sm:pr-5"
            >
              <article className="group relative h-[360px] w-[76vw] overflow-hidden rounded-[6px] border border-white/15 bg-[#0F291D] shadow-md sm:h-[400px] sm:w-[44vw] lg:h-[420px] lg:w-[23vw] xl:w-[320px]">
                <img
                  src={industry.image}
                  alt={industry.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Subtle Bottom Gradient for Text Readability */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A1116]/90 via-[#0A1116]/45 to-transparent"
                />

                {/* Card Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-[2.5px] w-6 bg-[#E66400] transition-all duration-300 group-hover:w-9" />
                    <span className="text-[11px] font-bold tracking-[0.12em] text-white/90 uppercase">
                      {industry.subtitle}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-['Oswald',sans-serif] text-[26px] leading-tight font-bold tracking-[0.02em] text-white uppercase sm:text-[28px]">
                      {industry.name}
                    </h3>
                    <svg
                      className="h-5 w-5 shrink-0 text-[#E66400] transition-transform duration-300 group-hover:translate-x-1"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Enquiry CTA Section */}
      <div className="mt-14 border-t border-white/10 bg-[#0F291D] py-14 sm:mt-16 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-['Oswald',sans-serif] text-[30px] leading-tight font-bold tracking-[0.01em] text-[#F4F2EC] uppercase sm:text-[36px]">
              LOOKING FOR THE RIGHT INDUSTRIAL SOLUTION?
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-stone-200 sm:text-[17px]">
              Get in touch with our team to discuss your product requirements and specifications.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-[4px] bg-[#E66400] px-7 py-3.5 text-[14px] font-bold tracking-[0.06em] text-white uppercase transition-colors duration-200 hover:bg-[#C95400]"
          >
            ENQUIRE NOW
          </Link>
        </div>
      </div>
    </section>
  );
}
