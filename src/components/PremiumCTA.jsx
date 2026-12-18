import { Link } from 'react-router-dom';

export default function PremiumCTA() {
  return (
    <section
      aria-label="Contact Call to Action"
      className="bg-[#163828] py-14 font-['Manrope',sans-serif] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-['Oswald',sans-serif] text-[clamp(2.2rem,4.4vw,3.5rem)] leading-[1.05] font-bold tracking-[0.01em] text-[#F4F2EC] uppercase">
          LET&apos;S BUILD SOMETHING EXCEPTIONAL TOGETHER
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.7] text-stone-200 sm:text-[17px]">
          Looking for premium stainless steel furniture and fabrication solutions? Connect with
          Bharat Steel Furniture and let us help you bring your requirements to life.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-[4px] bg-[#E66400] px-7 py-3.5 text-[14px] font-bold tracking-[0.06em] text-white uppercase transition-colors duration-200 hover:bg-[#C95400]"
          >
            Get In Touch
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-[4px] border border-white/40 bg-white px-7 py-3.5 text-[14px] font-bold tracking-[0.06em] text-[#163828] uppercase transition-colors duration-200 hover:bg-[#F4F2EC]"
          >
            Request A Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
