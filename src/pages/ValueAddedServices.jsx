import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import collageImg1 from '../assets/Hero sec images/collage image/12629fa2-216e-43db-a966-6495239c946f.png';
import collageImg2 from '../assets/Hero sec images/collage image/587b21d1-7e2f-481f-b039-4a379db97d00.png';
import collageImg3 from '../assets/Hero sec images/collage image/7be01ec9-4bbf-4eac-8742-fa91ccd86064.png';
import collageImg4 from '../assets/Hero sec images/collage image/8deb34ac-8f3c-4d52-b206-f25c67b9cd07.png';
import collageImg5 from '../assets/Hero sec images/collage image/e7451fbb-e9ba-4712-8b1c-15ca72f83346.png';
import collageImg6 from '../assets/Hero sec images/collage image/feec072d-5ade-4801-9f90-7ea2630996d5.png';
import collageImg7 from '../assets/Hero sec images/collage image/collage-7.jpg';

const services = [
  {
    number: '01',
    title: 'Custom Fabrication',
    description:
      'Tailored stainless steel fabrication solutions designed around specific project requirements and applications.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Precision Cutting & Sizing',
    description:
      'Accurate cutting and material sizing support for better fitment and efficient project execution.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Welding & Assembly',
    description:
      'Reliable welding and assembly solutions focused on precision, structural integrity and quality workmanship.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Surface Finishing & Polishing',
    description:
      'Professional finishing solutions that enhance the appearance and surface quality of stainless steel products.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l1.912 5.813a2 2 0 0 0 1.275 1.275L21 12l-5.813 1.912a2 2 0 0 0-1.275 1.275L12 21l-1.912-5.813a2 2 0 0 0-1.275-1.275L3 12l5.813-1.912a2 2 0 0 0 1.275-1.275L12 3z" />
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Design & Technical Coordination',
    description:
      'Project-specific technical coordination to align product specifications with customer requirements.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    number: '06',
    title: 'Project & Delivery Support',
    description:
      'Coordinated order processing, packaging and dispatch support for smooth project execution.',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
];

export default function ValueAddedServices() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.vas-collage-item', {
        scale: 0.94,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
      gsap.from('.vas-service-item', {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        delay: 0.15,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="font-['Manrope',sans-serif]">
      {/* 1. Main Two-Column Section (Deep Forest Green Theme) */}
      <section className="border-t border-white/10 bg-[#163828] py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Centered Heading & Description */}
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[3px] w-8 bg-[#E66400]" />
              <span className="text-[12px] font-bold tracking-[0.16em] text-[#FF8C38] uppercase sm:text-[13px]">
                INDUSTRIAL EXPERTISE &amp; SOLUTIONS
              </span>
              <span className="h-[3px] w-8 bg-[#E66400]" />
            </div>

            <h1 className="font-['Oswald',sans-serif] text-[clamp(2.5rem,4.8vw,4rem)] leading-[1.02] font-bold tracking-[0.01em] text-[#F4F2EC] uppercase">
              VALUE ADDED SERVICES
            </h1>

            <p className="mt-3.5 text-[15px] leading-[1.7] font-medium text-stone-200 sm:text-[17px]">
              Beyond supplying quality stainless steel products, we deliver project-oriented
              solutions that add value through customization, precision and professional
              execution.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT SIDE (50%): Clean Structured Editorial Collage */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3.5">
                {/* 1. Main Focal Hero Image */}
                <div className="vas-collage-item col-span-12 aspect-[16/10] overflow-hidden rounded-[4px] border border-white/20 bg-[#0F291D] shadow-md">
                  <img
                    src={collageImg1}
                    alt="Stainless steel infrastructure and fabrication"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* 2. Supporting Image – Middle Left */}
                <div className="vas-collage-item col-span-6 aspect-[4/3] overflow-hidden rounded-[4px] border border-white/20 bg-[#0F291D] shadow-sm">
                  <img
                    src={collageImg2}
                    alt="Architectural steel canopy and glass structure"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* 3. Supporting Image – Middle Right */}
                <div className="vas-collage-item col-span-6 aspect-[4/3] overflow-hidden rounded-[4px] border border-white/20 bg-[#0F291D] shadow-sm">
                  <img
                    src={collageImg4}
                    alt="Custom stainless steel staircase railing"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* 4. Supporting Image – Bottom Left (Asymmetric Wide) */}
                <div className="vas-collage-item col-span-7 aspect-[16/11] overflow-hidden rounded-[4px] border border-white/20 bg-[#0F291D] shadow-sm">
                  <img
                    src={collageImg7}
                    alt="Curved stainless steel and glass balcony railing"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* 5. Supporting Image – Bottom Right */}
                <div className="vas-collage-item col-span-5 aspect-[4/3.3] overflow-hidden rounded-[4px] border border-white/20 bg-[#0F291D] shadow-sm">
                  <img
                    src={collageImg5}
                    alt="Stainless steel and glass balustrade"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT SIDE (50%): 6 Service Cards */}
            <div className="lg:col-span-6">
              <div className="space-y-4">
                {services.map((service) => (
                  <div
                    key={service.number}
                    className="vas-service-item flex items-start gap-4 rounded-[4px] border border-white/10 bg-[#F4F2EC] p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E66400]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#163828] text-[#F4F2EC]">
                      {service.icon}
                    </div>
                    <div>
                      <h2 className="font-['Oswald',sans-serif] text-[19px] font-bold tracking-[0.01em] text-[#1A232C] uppercase">
                        <span className="mr-2 text-[#E66400]">{service.number}.</span>
                        {service.title}
                      </h2>
                      <p className="mt-1 text-[14px] leading-[1.6] text-[#4A5562]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
