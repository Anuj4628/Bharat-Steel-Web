import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PremiumCTA from '../components/PremiumCTA';
import heroWorkerImg from '../assets/about/about-hero-worker.jpg';
import galleryWeldingImg from '../assets/about/about-gallery-welding.jpg';
import galleryInspectionImg from '../assets/about/about-gallery-inspection.jpg';
import busStopImg from '../assets/our product/BusStop.webp';
import ssRailingImg from '../assets/our product/SS_Pipe_Glass_Railing.webp';
import glassCanopyImg from '../assets/our product/Glass Canopy & Shed.webp';
import ssGateGrillImg from '../assets/our product/Stainless Steel Gate & Grill.webp';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  {
    src: galleryWeldingImg,
    alt: 'Indian steel technician performing precision TIG welding on stainless steel pipe railings',
    caption: 'Precision TIG Welding & Assembly',
    category: 'Fabrication',
  },
  {
    src: galleryInspectionImg,
    alt: 'Engineer inspecting brushed stainless steel railing dimensions with vernier calipers',
    caption: 'Dimensional Inspection & Quality Check',
    category: 'Quality',
  },
  {
    src: busStopImg,
    alt: 'Stainless steel bus stop shelter fabricated for public transit infrastructure',
    caption: 'Public Transit & Infrastructure Steel Work',
    category: 'Application',
  },
];

const strengths = [
  {
    number: '01',
    title: 'Consistent Product Quality',
    description:
      'Every piece of steel furniture, railing, and structural fabrication is executed with strict attention to finish, strength, and usability.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Versatile Product Range',
    description:
      'From residential gates and railings to commercial canopies, benches, canteen furniture, and transit shelters under one roof.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Practical Reliability',
    description:
      'Focused on dependable coordination, durable material selection, and workmanship built to perform in demanding everyday environments.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Customer-Focused Service',
    description:
      'Working closely with homeowners, architects, contractors, and infrastructure teams to align fabrication with exact project needs.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
];

export default function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-hero-animate', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.about-reveal').forEach((section) => {
        gsap.from(section, {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="font-['Manrope',sans-serif]">
      {/* 1. HERO SECTION – Full-Screen Split Chevron Industrial Design */}
      <section className="relative overflow-hidden bg-[#163828]">
        <div className="relative flex min-h-[540px] flex-col lg:h-[calc(100vh-112px)] lg:min-h-[580px] lg:flex-row xl:h-[calc(100vh-120px)]">
          {/* Left Panel: Deep Forest Green with Subtle Background Texture */}
          <div className="relative z-10 flex w-full items-center px-5 py-14 sm:px-8 sm:py-16 lg:w-[54%] lg:px-12 lg:py-14 xl:px-16">
            <img
              src={galleryWeldingImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-12 mix-blend-luminosity"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0F291D]/90 via-[#163828]/85 to-[#163828]/70"
            />

            <div className="relative z-10 max-w-xl">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="about-hero-animate mb-5 flex items-center gap-2 text-[13px] font-medium text-stone-300"
              >
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
                >
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                  <span>Home</span>
                </Link>
                <span aria-hidden="true" className="text-stone-400">
                  /
                </span>
                <span className="font-semibold text-[#FF8C38]">About Us</span>
              </nav>

              {/* Two-Tone Heading */}
              <h1 className="about-hero-animate font-['Oswald',sans-serif] text-[clamp(2.75rem,5vw,4.5rem)] leading-[1.02] font-bold tracking-[0.02em] uppercase">
                <span className="text-[#FF8C38]">ABOUT </span>
                <span className="text-white">US</span>
              </h1>

              {/* Dual Accent Underline */}
              <div className="about-hero-animate mt-3 flex items-center">
                <span className="h-[3px] w-14 bg-[#E66400]" />
                <span className="h-[3px] w-14 bg-white" />
              </div>

              {/* Supporting Introduction */}
              <p className="about-hero-animate mt-5 text-[15px] leading-[1.75] text-stone-200 sm:text-[17px]">
                Bharat Steel Furniture delivers dependable stainless steel furniture, architectural
                railings, steel grilling, and structural fabrication solutions across residential,
                commercial, and infrastructure environments.
              </p>

              {/* CTA Button */}
              <div className="about-hero-animate mt-8">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E66400] px-7 py-3.5 text-[14px] font-bold tracking-[0.04em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C95400]"
                >
                  <span>Explore Our Products</span>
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
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Panel: Branded Photorealistic Industrial Photograph + Chevron Divider */}
          <div className="relative h-[340px] w-full sm:h-[400px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[54%]">
            {/* Layered Chevron Accent Ribbons (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 560"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-y-0 -left-1 z-20 hidden h-full w-32 lg:block xl:w-40"
            >
              <polygon points="0,0 78,0 132,280 52,560 0,560" fill="#163828" />
              <polygon points="78,0 100,0 154,280 74,560 52,560 132,280" fill="#0F291D" />
              <polygon points="100,0 120,0 174,280 94,560 74,560 154,280" fill="#E66400" />
              <polygon points="120,0 130,0 180,280 104,560 94,560 174,280" fill="#FFFFFF" />
            </svg>

            <img
              src={heroWorkerImg}
              alt="Bharat Steel Furniture supervisor wearing company-branded jacket inside stainless steel workshop"
              className="h-full w-full object-cover object-top lg:object-center"
            />
          </div>
        </div>
      </section>

      {/* 2. OUR MISSION & OUR VISION */}
      <section className="about-reveal bg-[#F4F2EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[3px] w-8 bg-[#E66400]" />
              <span className="text-[12px] font-bold tracking-[0.16em] text-[#163828] uppercase">
                Our Purpose
              </span>
              <span className="h-[3px] w-8 bg-[#E66400]" />
            </div>
            <h2 className="font-['Oswald',sans-serif] text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.04] font-bold text-[#163828] uppercase">
              MISSION &amp; VISION
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* Mission */}
            <div className="rounded-[4px] border-t-4 border-[#E66400] bg-white p-8 shadow-xs sm:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#163828] text-[#F4F2EC]">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </div>
              <h3 className="font-['Oswald',sans-serif] text-[26px] font-bold tracking-[0.02em] text-[#1A232C] uppercase">
                Our Mission
              </h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4A5562] sm:text-[16px]">
                To supply and fabricate durable, precision-finished stainless steel furniture,
                railings, canopies, and structural components that meet the practical needs of
                residential, commercial, and public infrastructure projects through honest service
                and consistent workmanship.
              </p>
            </div>

            {/* Vision */}
            <div className="rounded-[4px] border-t-4 border-[#163828] bg-white p-8 shadow-xs sm:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#E66400] text-white">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3 className="font-['Oswald',sans-serif] text-[26px] font-bold tracking-[0.02em] text-[#1A232C] uppercase">
                Our Vision
              </h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4A5562] sm:text-[16px]">
                To build lasting trust as a reliable stainless steel fabrication and engineering
                partner, recognized for quality materials, clean architectural finishes, and
                dependable execution across diverse projects and cities in India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR WORK / INDUSTRIAL GALLERY */}
      <section className="about-reveal border-t border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:mb-12 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <div className="mb-2.5 flex items-center gap-3">
                <span className="h-[3px] w-8 bg-[#E66400]" />
                <span className="text-[12px] font-bold tracking-[0.16em] text-[#163828] uppercase">
                  Industrial Environment
                </span>
              </div>
              <h2 className="font-['Oswald',sans-serif] text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.04] font-bold text-[#1A232C] uppercase">
                OUR WORK &amp; WORKSHOP
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-[1.65] text-[#4A5562] sm:text-[15px]">
              A closer look at stainless steel processing, precision inspection, material handling,
              and finished architectural installations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {galleryItems.map((item) => (
              <figure
                key={item.caption}
                className="group relative flex flex-col overflow-hidden rounded-[4px] border border-stone-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E66400]/60 hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex flex-1 flex-col justify-center border-t-2 border-[#E66400]/80 bg-white p-5">
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[#146C32] uppercase">
                    {item.category}
                  </span>
                  <p className="mt-1 font-['Oswald',sans-serif] text-[21px] leading-tight font-bold tracking-[0.01em] text-[#1A232C] uppercase">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRODUCT FEATURE 01 – Left Content, Right Image */}
      <section className="about-reveal border-t border-stone-200 bg-[#F4F2EC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <span className="text-[12px] font-bold tracking-[0.15em] text-[#146C32] uppercase">
                Featured Product · 01
              </span>
              <h2 className="mt-2 font-['Oswald',sans-serif] text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] font-bold text-[#1A232C] uppercase">
                SS PIPE &amp; GLASS RAILING
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#4A5562] sm:text-[16px]">
                Fabricated from stainless steel pipes paired with toughened architectural glass, our
                railing systems balance safety with a crisp, modern finish across staircases,
                balconies, and high-traffic transit concourses.
              </p>
              <ul className="mt-5 space-y-2 text-[14px] font-medium text-[#3D4852]">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#E66400]" />
                  Commercial &amp; Office Staircases
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#E66400]" />
                  Metro &amp; Infrastructure Concourses
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#E66400]" />
                  Residential Balconies &amp; Terraces
                </li>
              </ul>
              <Link
                to="/products/ss-pipe-glass-railing"
                className="mt-7 inline-flex items-center gap-2 rounded-[4px] bg-[#E66400] px-6 py-3 text-[14px] font-bold tracking-[0.05em] text-white uppercase transition-colors hover:bg-[#C95400]"
              >
                <span>View Product Details</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -right-2.5 -bottom-2.5 h-full w-full rounded-[4px] bg-[#163828] sm:-right-3.5 sm:-bottom-3.5"
                />
                <div className="relative overflow-hidden rounded-[4px] border-2 border-white bg-white shadow-md">
                  <img
                    src={ssRailingImg}
                    alt="SS Pipe and Glass Railing fabricated by Bharat Steel Furniture"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRODUCT FEATURE 02 – Left Image, Right Content (Deep Forest Green Treatment) */}
      <section className="about-reveal bg-[#163828] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 -left-2.5 h-full w-full rounded-[4px] bg-[#E66400] sm:-bottom-3.5 sm:-left-3.5"
                />
                <div className="relative overflow-hidden rounded-[4px] border-2 border-white/80 bg-[#0F291D] shadow-lg">
                  <img
                    src={glassCanopyImg}
                    alt="Glass Canopy and Shed fabricated with structural steel framing"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              <span className="text-[12px] font-bold tracking-[0.15em] text-[#FF8C38] uppercase">
                Featured Product · 02
              </span>
              <h2 className="mt-2 font-['Oswald',sans-serif] text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] font-bold text-[#F4F2EC] uppercase">
                GLASS CANOPY &amp; SHED
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-stone-200 sm:text-[16px]">
                Engineered with sturdy structural steel support and toughened glass panels, our
                canopies and sheds provide reliable overhead weather protection for building
                entrances, walkways, and corporate facades.
              </p>
              <ul className="mt-5 space-y-2 text-[14px] font-medium text-stone-200">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF8C38]" />
                  Commercial Building Entrances
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF8C38]" />
                  Covered Walkways &amp; Plazas
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#FF8C38]" />
                  Institutional &amp; Corporate Facades
                </li>
              </ul>
              <Link
                to="/products/glass-canopy-and-shed"
                className="mt-7 inline-flex items-center gap-2 rounded-[4px] bg-[#E66400] px-6 py-3 text-[14px] font-bold tracking-[0.05em] text-white uppercase transition-colors hover:bg-[#C95400]"
              >
                <span>View Product Details</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRODUCT FEATURE 03 – Left Image, Right Content (Crisp White Treatment) */}
      <section className="about-reveal bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-2.5 -left-2.5 h-full w-full rounded-[4px] bg-[#163828] sm:-bottom-3.5 sm:-left-3.5"
                />
                <div className="relative overflow-hidden rounded-[4px] border-2 border-white bg-stone-100 shadow-md">
                  <img
                    src={ssGateGrillImg}
                    alt="Custom fabricated Stainless Steel Gate and Security Grill"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="text-[12px] font-bold tracking-[0.15em] text-[#146C32] uppercase">
                Featured Product · 03
              </span>
              <h2 className="mt-2 font-['Oswald',sans-serif] text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] font-bold text-[#1A232C] uppercase">
                STAINLESS STEEL GATE &amp; GRILL
              </h2>
              <p className="mt-4 text-[15px] leading-[1.75] text-[#4A5562] sm:text-[16px]">
                Custom-welded and finished for long-term corrosion resistance, our stainless steel
                gates and grills deliver dependable perimeter security and clean aesthetics for
                residential societies, offices, and industrial properties.
              </p>
              <ul className="mt-5 space-y-2 text-[14px] font-medium text-[#3D4852]">
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#E66400]" />
                  Residential &amp; Society Main Gates
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#E66400]" />
                  Commercial &amp; Industrial Perimeters
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#E66400]" />
                  Window &amp; Balcony Safety Grills
                </li>
              </ul>
              <Link
                to="/products/stainless-steel-gate-and-grill"
                className="mt-7 inline-flex items-center gap-2 rounded-[4px] bg-[#163828] px-6 py-3 text-[14px] font-bold tracking-[0.05em] text-white uppercase transition-colors hover:bg-[#E66400]"
              >
                <span>View Product Details</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE BHARAT STEEL? */}
      <section className="about-reveal border-t border-[#123D2D]/10 bg-[#E8F1E8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[3px] w-8 bg-[#E66400]" />
              <span className="text-[12px] font-bold tracking-[0.16em] text-[#123D2D] uppercase">
                Our Strengths
              </span>
              <span className="h-[3px] w-8 bg-[#E66400]" />
            </div>
            <h2 className="font-['Oswald',sans-serif] text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.04] font-bold text-[#123D2D] uppercase">
              WHY CHOOSE BHARAT STEEL?
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {strengths.map((item) => (
              <div
                key={item.number}
                className="rounded-[4px] border border-[#123D2D]/15 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#E66400]/60 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#163828] text-[#F4F2EC]">
                    {item.icon}
                  </div>
                  <span className="font-['Oswald',sans-serif] text-[22px] font-bold text-[#E66400]">
                    {item.number}
                  </span>
                </div>
                <h3 className="mt-4 font-['Oswald',sans-serif] text-[21px] leading-tight font-bold text-[#1A232C] uppercase">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#4A5562]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION (Reusing Existing Component) */}
      <PremiumCTA />
    </div>
  );
}
