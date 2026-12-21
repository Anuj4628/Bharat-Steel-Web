import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { heroSlides } from '../data/heroSlides';
import kokilabenImg from '../assets/projects/kokilaben-hospital.jpg';
import conradPuneImg from '../assets/projects/conrad-pune.jpg';
import mgHospitalImg from '../assets/projects/mg-hospital-parel.jpg';

const SECTOR_MAP = {
  'T2 TO DHARAVI': 'Transportation',
  'GRANT ROAD TO CST': 'Transportation',
  'BKC BULLET TRAIN PROJECT': 'Transportation',
  'SHAPOORJI PALLONJI': 'Transportation',
  'RAM MANOHAR LOHIA': 'College',
  'RAHEJA RESIDENCY': 'Residential',
  'AVENUE SUPERMARTS LTD.': 'Commercial',
  'RAMADA PLAZA': 'Hotel',
};

const CATEGORIES = [
  'All Projects',
  'Hotel',
  'Hospital',
  'Transportation',
  'College',
  'Residential',
  'Commercial',
  'Pharma',
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const projects = useMemo(
    () => [
      ...heroSlides.map((slide) => ({
        ...slide,
        sector: SECTOR_MAP[slide.headline] || 'Commercial',
      })),
      {
        id: 'kokilaben-hospital',
        headline: 'KOKILABEN DHIRUBHAI AMBANI HOSPITAL',
        location: 'ANDHERI WEST, MUMBAI',
        tagline:
          'Precision stainless steel fabrication and architectural metalwork for Kokilaben Dhirubhai Ambani Hospital and Medical Research Institute.',
        image: kokilabenImg,
        imageAlt:
          'Kokilaben Dhirubhai Ambani Hospital and Medical Research Institute, Mumbai',
        sector: 'Hospital',
      },
      {
        id: 'mg-hospital-parel',
        headline: 'MAHATMA GANDHI HOSPITAL',
        location: 'PAREL, MUMBAI',
        tagline:
          'Durable stainless steel fabrication and architectural metalwork for Mahatma Gandhi Hospital, Parel.',
        image: mgHospitalImg,
        imageAlt: 'Mahatma Gandhi Hospital, Parel, Mumbai',
        sector: 'Hospital',
      },
      {
        id: 'conrad-pune',
        headline: 'CONRAD HOTEL AND RESORTS',
        location: 'PUNE, MAHARASHTRA',
        tagline:
          'Precision stainless steel fabrication and architectural metalwork for Conrad Hotel and Resorts, Pune.',
        image: conradPuneImg,
        imageAlt: 'Conrad Hotel and Resorts, Pune',
        sector: 'Hotel',
      },
    ],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return projects;
    return projects.filter((project) => project.sector === activeCategory);
  }, [activeCategory, projects]);

  return (
    <div className="bg-[#F8F8F5] font-['Manrope',sans-serif] text-[#20272B]">
      {/* 1. Premium Projects Hero Section (CSS-only, no images) */}
      <section className="relative overflow-hidden bg-[#123D2D] py-16 text-white sm:py-20 lg:py-24">
        {/* Subtle architectural grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-[#0C2B20]/60"
        />

        <div className="relative mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-[13px] font-medium text-white/75"
          >
            <Link to="/" className="transition-colors hover:text-[#E87500]">
              Home
            </Link>
            <span aria-hidden="true" className="text-white/40">
              /
            </span>
            <span className="font-semibold text-white">Projects</span>
          </nav>

          <div className="max-w-3xl">
            <div className="mb-4 h-[3px] w-16 bg-[#E87500]" />
            <h1 className="font-['Oswald',sans-serif] text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.02] font-bold tracking-[0.02em] text-white uppercase">
              Our Projects
            </h1>
            <p className="mt-3 font-['Oswald',sans-serif] text-[clamp(1.1rem,2vw,1.45rem)] font-semibold tracking-[0.08em] text-[#E87500] uppercase">
              Engineering Excellence. Built to Last.
            </p>
            <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.75] text-white/85 sm:text-[16.5px]">
              Explore our project portfolio showcasing our expertise in delivering quality-driven architectural and industrial solutions across diverse sectors.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Category Filter Navigation + Project Portfolio Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-[4px] px-4 py-2 font-['Oswald',sans-serif] text-[13.5px] font-semibold tracking-[0.08em] uppercase transition-all duration-200 ${
                      isActive
                        ? 'bg-[#E87500] text-white shadow-xs'
                        : 'border border-[#123D2D]/20 bg-[#F0F1ED] text-[#123D2D] hover:border-[#123D2D] hover:bg-[#123D2D] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="shrink-0 text-[12.5px] font-semibold tracking-[0.08em] text-[#626B68] uppercase">
              Showing {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'Project' : 'Projects'}
            </span>
          </div>

          {/* Editorial Architectural Project Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-[8px] border border-stone-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E87500]/70 hover:shadow-lg"
                >
                  {/* Project Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F0F1ED]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C2B20]/45 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />
                    <span className="absolute top-4 left-4 rounded-[3px] bg-[#123D2D] px-3 py-1 font-['Oswald',sans-serif] text-[11px] font-semibold tracking-[0.1em] text-white uppercase shadow-xs">
                      {project.sector}
                    </span>
                  </div>

                  {/* Project Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11.5px] font-bold tracking-[0.1em] text-[#E87500] uppercase">
                        {project.location}
                      </p>
                      <h2 className="mt-1.5 font-['Oswald',sans-serif] text-[22px] leading-[1.15] font-bold tracking-[0.02em] text-[#20272B] uppercase transition-colors group-hover:text-[#123D2D]">
                        {project.headline}
                      </h2>
                      <p className="mt-2.5 text-[14px] leading-[1.65] text-[#626B68]">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-stone-100 pt-4">
                      {project.logo ? (
                        <img
                          src={project.logo}
                          alt={project.logoAlt}
                          className="h-8 w-auto max-w-[130px] object-contain"
                        />
                      ) : (
                        <span className="text-[12px] font-semibold tracking-[0.06em] text-[#123D2D] uppercase">
                          Bharat Steel Furniture
                        </span>
                      )}

                      <Link
                        to={`/contact?product=${encodeURIComponent(project.headline)}`}
                        className="inline-flex items-center gap-1.5 font-['Oswald',sans-serif] text-[13px] font-bold tracking-[0.08em] text-[#123D2D] uppercase transition-colors group-hover:text-[#E87500]"
                      >
                        Enquire
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-200 group-hover:translate-x-1"
                        >
                          &rarr;
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[8px] border border-stone-200 bg-white px-6 py-14 text-center">
              <p className="font-['Oswald',sans-serif] text-[20px] font-bold tracking-[0.04em] text-[#123D2D] uppercase">
                No Projects Listed Under {activeCategory} Yet
              </p>
              <p className="mt-2 text-[14.5px] text-[#626B68]">
                More {activeCategory.toLowerCase()} projects will be added soon.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
