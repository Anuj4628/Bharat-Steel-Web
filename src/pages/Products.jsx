import { Link } from 'react-router-dom';
import { products } from '../data/products';
import steelBgImg from '../assets/Hero sec images/slide 1 image.png';

const whyChooseItems = [
  {
    id: '01',
    title: 'Quality & Precision',
    description:
      'Every product is manufactured with attention to detail, precision and consistent quality standards.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    ),
  },
  {
    id: '02',
    title: 'Custom Fabrication Solutions',
    description:
      'We provide tailored stainless steel and structural fabrication solutions based on project requirements.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    id: '03',
    title: 'Durable & Reliable Materials',
    description:
      'Our products are designed to deliver strength, durability and dependable performance across applications.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    id: '04',
    title: 'Experienced Technical Expertise',
    description:
      'Our technical team focuses on practical engineering solutions, accurate execution and professional workmanship.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    id: '05',
    title: 'Project Commitment',
    description:
      'We prioritize timely coordination, reliable execution and long-term client relationships.',
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function Products() {
  return (
    <div className="font-['Manrope',sans-serif]">
      {/* 1. Continuous Our Products Section */}
      <section className="bg-[#F4F2EC] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          {/* Centered Heading & Description */}
          <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-[3px] w-8 bg-[#E66400]" />
              <span className="text-[12px] font-bold tracking-[0.16em] text-[#163828] uppercase sm:text-[13px]">
                Industrial Steel Products &amp; Engineering Solutions
              </span>
              <span className="h-[3px] w-8 bg-[#E66400]" />
            </div>

            <h1 className="font-['Oswald',sans-serif] text-[clamp(2.5rem,4.8vw,4rem)] leading-[1.02] font-bold tracking-[0.01em] text-[#163828] uppercase">
              OUR PRODUCTS
            </h1>

            <p className="mt-3.5 text-[15px] leading-[1.7] font-medium text-[#4A5562] sm:text-[17px]">
              Explore our range of precision-engineered stainless steel furniture, architectural
              railings, canopies, and public infrastructure products built for lasting performance.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 lg:gap-5">
            {products.map((product) => {
              const targetUrl = product.route || `/products/${product.slug}`;
              return (
                <Link
                  key={product.id}
                  to={targetUrl}
                  className="group flex w-full flex-col overflow-hidden rounded-[4px] border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E66400]/60 hover:shadow-md sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.9375rem)]"
                >
                  {/* Product Image */}
                  <div className="relative h-[230px] w-full overflow-hidden bg-stone-100 sm:h-[240px] lg:h-[250px]">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <span className="text-[11px] font-bold tracking-[0.12em] text-[#146C32] uppercase">
                        {product.category}
                      </span>
                      <h2 className="mt-1 font-['Oswald',sans-serif] text-[22px] leading-tight font-bold tracking-[0.01em] text-[#1A232C] uppercase transition-colors duration-200 group-hover:text-[#E66400]">
                        {product.name}
                      </h2>
                      <p className="mt-1.5 line-clamp-3 text-[13.5px] leading-[1.55] text-[#4A5562]">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-3.5 border-t border-stone-100 pt-3">
                      <span className="inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] text-[#E66400] uppercase transition-colors duration-200 group-hover:text-[#C95400]">
                        <span>View Details</span>
                        <svg
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Explore All Products Button */}
          <div className="mt-10 flex justify-center sm:mt-12">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent('open-products-megamenu'))
              }
              className="inline-flex items-center gap-2.5 rounded-[4px] bg-[#163828] px-7 py-3.5 font-['Oswald',sans-serif] text-[15px] font-bold tracking-[0.08em] text-white uppercase shadow-md transition-colors duration-200 hover:bg-[#E87500]"
            >
              <span>Explore All Products</span>
              <span aria-hidden="true">&rarr;</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us – Split Curved Industrial Section */}
      <section className="overflow-hidden border-t border-stone-200 bg-[#F4F2EC]">
        <div className="flex flex-col lg:flex-row">
          {/* Left Side (45%): Curved Deep Forest Green Panel with Subtle Steel Background */}
          <div className="relative flex items-center overflow-hidden bg-gradient-to-br from-[#0F291D] via-[#163828] to-[#1E4B35] px-6 py-12 sm:px-10 sm:py-14 lg:w-[45%] lg:rounded-r-[260px] lg:px-12 lg:py-16 xl:px-16">
            <img
              src={steelBgImg}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
            />
            <div className="relative z-10 max-w-md">
              {/* Small Arrow/Line Element */}
              <div className="mb-6 flex items-center gap-2 text-[#E66400]">
                <span className="h-[2px] w-10 bg-[#E66400]" />
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>

              <h2 className="font-['Oswald',sans-serif] text-[clamp(2.5rem,4.4vw,3.75rem)] leading-[1.02] font-bold tracking-[0.01em] text-[#F4F2EC] uppercase">
                WHY
                <br />
                CHOOSE US
              </h2>

              <p className="mt-4 text-[15px] leading-[1.7] font-medium text-stone-200 sm:text-[16px]">
                Delivering dependable stainless steel products, architectural fabrication, and
                infrastructure solutions built on precision and trust.
              </p>
            </div>
          </div>

          {/* Right Side (55%): Vertical Advantages List on Warm Cream */}
          <div className="flex flex-1 items-center bg-[#F4F2EC] px-5 py-10 sm:px-10 sm:py-12 lg:w-[55%] lg:px-12 lg:py-14 xl:px-16">
            <div className="w-full space-y-6">
              {whyChooseItems.map((item) => (
                <div key={item.id} className="flex items-start gap-4 sm:gap-5">
                  {/* Circular Icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#163828] text-[#F4F2EC] shadow-sm sm:h-14 sm:w-14">
                    {item.icon}
                  </div>

                  {/* Thin Connecting Line */}
                  <div className="mt-6 hidden h-[1px] w-7 shrink-0 bg-stone-300 sm:block" />

                  {/* Heading & Description */}
                  <div className="pt-0.5">
                    <h3 className="font-['Oswald',sans-serif] text-[20px] font-bold tracking-[0.01em] text-[#1A232C] uppercase sm:text-[22px]">
                      <span className="mr-2 text-[#E66400]">{item.id}.</span>
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#4A5562] sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
