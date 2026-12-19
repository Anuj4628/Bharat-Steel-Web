import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { heroSlides } from '../data/heroSlides';

const AUTOPLAY_INTERVAL = 3500;

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);
  const timerRef = useRef(null);
  const touchStartX = useRef(null);

  const totalSlides = heroSlides.length;
  const activeSlide = heroSlides[currentIndex];

  const startAutoplay = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL);
  }, [totalSlides]);

  const goToSlide = useCallback(
    (index) => {
      setCurrentIndex((index + totalSlides) % totalSlides);
      startAutoplay();
    },
    [totalSlides, startAutoplay]
  );

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // Preload slide images once to prevent transition flicker
  useEffect(() => {
    heroSlides.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
      if (slide.logo) {
        const logo = new Image();
        logo.src = slide.logo;
      }
    });
  }, []);

  // Continuous autoplay — never pauses on hover
  useEffect(() => {
    startAutoplay();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoplay]);

  // GSAP fast, smooth slide transition (~500ms)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (bgRef.current) {
        tl.fromTo(
          bgRef.current,
          { scale: 1.04, opacity: 0.85 },
          { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
          0
        );
      }

      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll('.hero-animate');
        tl.fromTo(
          items,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power2.out',
          },
          0.05
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, [currentIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section
      ref={heroRef}
      aria-label="Featured Infrastructure Projects"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-[560px] w-full flex-col justify-between overflow-hidden bg-[#0F171E] font-['Manrope',sans-serif] lg:min-h-[calc(100vh-112px)] xl:min-h-[calc(100vh-120px)]"
    >
      {/* Full-Bleed Sharp Background Image */}
      <img
        ref={bgRef}
        key={`bg-${activeSlide.id}`}
        src={activeSlide.image}
        alt={activeSlide.imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
      />

      {/* Content Container */}
      {activeSlide.isCenteredShowcase ? (
        /* Project Showcase Layout (Ramada / Raheja / DMart Slides) */
        <div
            className={`relative z-10 flex flex-1 items-center px-5 py-8 sm:px-8 lg:px-12 xl:px-16 ${
              activeSlide.cardAlign === 'center'
                ? 'justify-center'
                : activeSlide.cardAlign === 'left'
                  ? 'justify-start'
                  : 'justify-end'
            }`}
          >
            <div
              ref={contentRef}
              key={`content-${activeSlide.id}`}
              className={`flex w-full max-w-xl flex-col rounded-[4px] bg-[#0A1116]/65 px-6 py-7 backdrop-blur-md sm:px-8 sm:py-8 ${
                activeSlide.cardAlign === 'center'
                  ? 'items-center border border-white/15 text-center'
                  : activeSlide.cardAlign === 'left'
                    ? 'items-start border-l-4 border-[#E66400] text-left'
                    : 'items-start border-r-4 border-[#E66400] text-left'
              }`}
            >
              <span className="hero-animate text-[12px] font-bold tracking-[0.22em] text-[#FF8C38] uppercase sm:text-[13px]">
                {activeSlide.category}
              </span>

              <h1 className="hero-animate mt-2 font-['Oswald',sans-serif] text-[clamp(2.75rem,5.4vw,4.75rem)] leading-[0.98] font-bold tracking-[0.02em] text-white uppercase">
                {activeSlide.headline}
              </h1>

              <h2 className="hero-animate mt-2 font-['Oswald',sans-serif] text-[clamp(1.25rem,2.2vw,1.75rem)] font-semibold tracking-[0.14em] text-[#F4F2EC] uppercase">
                {activeSlide.location}
              </h2>

              {activeSlide.route && (
                <p className="hero-animate mt-1.5 text-[13px] font-bold tracking-[0.18em] text-[#FF8C38] uppercase sm:text-[14px]">
                  {activeSlide.route}
                </p>
              )}

              <p className="hero-animate mt-4 text-[15px] font-medium italic tracking-[0.02em] text-stone-200 sm:text-[17px]">
                {activeSlide.tagline}
              </p>

              {/* Official Logo */}
              {activeSlide.logo && (
                <div className="hero-animate mt-6 flex flex-col items-start">
                  {activeSlide.associatedWithLabel && (
                    <span className="mb-2 text-[11px] font-bold tracking-[0.16em] text-[#FF8C38] uppercase">
                      {activeSlide.associatedWithLabel}
                    </span>
                  )}
                  <div className="rounded-[4px] bg-white px-5 py-3 shadow-md sm:px-6 sm:py-3.5">
                    <img
                      src={activeSlide.logo}
                      alt={activeSlide.logoAlt}
                      className="h-12 w-auto object-contain sm:h-14"
                    />
                  </div>
                </div>
              )}
            </div>
        </div>
      ) : (
        /* Left-Aligned Frosted Content Card (Other Slides) */
        <div className="relative z-10 flex flex-1 items-center px-5 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-6 xl:px-16">
          <div
            ref={contentRef}
            key={`content-${activeSlide.id}`}
            className="w-full max-w-2xl rounded-[4px] border-l-4 border-[#E66400] bg-[#0A1116]/65 p-5 backdrop-blur-md sm:p-7"
          >
            {/* Category Label */}
            <div className="hero-animate mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#E66400]" />
              <span className="text-[12px] font-bold tracking-[0.16em] text-[#FF8C38] uppercase sm:text-[13px]">
                {activeSlide.category}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="hero-animate font-['Oswald',sans-serif] text-[clamp(2.35rem,4.4vw,4.35rem)] leading-[1.02] font-bold tracking-[0.01em] text-white uppercase">
              {activeSlide.headline}
            </h1>

            {/* Supporting Description */}
            <p className="hero-animate mt-4 max-w-xl text-[15px] leading-[1.7] font-medium text-stone-200 sm:text-[17px]">
              {activeSlide.description}
            </p>

            {/* Compact Project Information Labels */}
            <div className="hero-animate mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-[4px] border border-white/20 bg-[#0A1116]/65 px-3.5 py-2 backdrop-blur-[2px]">
                <span className="text-[11px] font-bold tracking-[0.1em] text-stone-300 uppercase">
                  Associated Company:
                </span>
                <span className="text-[13px] font-bold tracking-[0.03em] text-[#FF8C38] sm:text-[14px]">
                  {activeSlide.associatedCompany}
                </span>
              </div>

              {activeSlide.location && (
                <div className="inline-flex items-center gap-2 rounded-[4px] border border-white/20 bg-[#0A1116]/65 px-3.5 py-2 backdrop-blur-[2px]">
                  <span className="text-[11px] font-bold tracking-[0.1em] text-stone-300 uppercase">
                    Location:
                  </span>
                  <span className="text-[13px] font-bold tracking-[0.03em] text-white sm:text-[14px]">
                    {activeSlide.location}
                  </span>
                </div>
              )}
            </div>

            {/* Two CTA Buttons */}
            <div className="hero-animate mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#E66400] px-6 py-3.5 text-[14px] font-bold tracking-[0.06em] text-white uppercase transition-colors duration-200 hover:bg-[#C95400]"
              >
                <span>EXPLORE OUR PROJECTS</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-[4px] border border-white/35 bg-[#0A1116]/60 px-6 py-3.5 text-[14px] font-bold tracking-[0.06em] text-white uppercase backdrop-blur-[2px] transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#1A232C]"
              >
                <span>REQUEST A QUOTE</span>
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Slider Navigation: Counter + Progress Bars (Left) & Prev/Next Arrows (Right) */}
      <div className="relative z-10 px-5 pr-20 pb-5 sm:px-8 sm:pr-24 lg:px-12 lg:pr-24 lg:pb-6 xl:px-16 xl:pr-24">
        <div className="flex items-center justify-between">
          {/* Slide Counter & Three Progress Indicators */}
          <div
            className="inline-flex items-center gap-4 rounded-[4px] border border-white/15 bg-[#0A1116]/70 px-4 py-2.5 backdrop-blur-[2px]"
            role="tablist"
            aria-label="Hero slides"
          >
            <div className="font-['Oswald',sans-serif] text-[16px] font-bold tracking-[0.08em] text-white">
              <span>{activeSlide.number}</span>
              <span className="text-stone-400"> / 0{totalSlides}</span>
            </div>

            <div className="flex items-center gap-2.5">
              {heroSlides.map((slide, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${slide.number}: ${slide.headline}`}
                    onClick={() => goToSlide(idx)}
                    className="group flex flex-col items-start gap-1 py-0.5 focus:outline-none"
                  >
                    <span
                      className={`h-[3px] rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-10 bg-[#E66400] sm:w-12'
                          : 'w-6 bg-white/30 group-hover:bg-white/60 sm:w-8'
                      }`}
                    />
                    <span
                      className={`text-[10px] font-bold tracking-[0.08em] transition-colors ${
                        isActive ? 'text-white' : 'text-stone-400 group-hover:text-stone-200'
                      }`}
                    >
                      {slide.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Previous / Next Arrows */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/25 bg-[#0A1116]/70 text-white backdrop-blur-[2px] transition-colors duration-200 hover:border-[#E66400] hover:bg-[#E66400]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/25 bg-[#0A1116]/70 text-white backdrop-blur-[2px] transition-colors duration-200 hover:border-[#E66400] hover:bg-[#E66400]"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
