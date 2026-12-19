import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import bharatLogo from '../assets/logo/bharat-logo.png';
import { navLinks } from '../data/navigation';

const megaMenuColumns = [
  {
    id: 1,
    title: 'STEEL PRODUCTS',
    items: [
      'Railings Turnkey Project',
      'SS Benches',
      'SS Dustbin',
      'SS Bicycle Stand',
      'SS Bollards',
      'SS Bus Shelter',
      'SS Design Steel Furniture',
      'SS Safety Door And Frames',
      'SS Drywall Stone Cladding Clamp',
    ],
  },
  {
    id: 2,
    title: 'INDUSTRIAL PROJECTS',
    items: [
      'Gratings',
      'Turnkey Projects',
      'Expansion Joint',
      'Custom Fabrication',
      'SS Corner Guard',
    ],
  },
  {
    id: 3,
    title: 'INTERIOR PROJECTS',
    items: [
      'SS Planters',
      'Residential Railing',
      'SS Cladding',
      'PVD Design Furniture',
      'Metal Wall Art',
      'Water Jet Steel Design',
      'SS PVD Coated Screen And Partitions',
    ],
  },
  {
    id: 4,
    title: 'EXTERIOR PROJECTS',
    items: [
      'SS Cladding',
      'SS Railing',
      'Facades',
      'Canopies',
      'SS Benches',
      'Pergola',
      'SS Swing',
    ],
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const closeTimerRef = useRef(null);

  const openMegaMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsMegaOpen(true);
  };

  const closeMegaMenu = () => {
    closeTimerRef.current = setTimeout(() => {
      setIsMegaOpen(false);
    }, 120);
  };

  return (
    <header className="sticky top-0 z-50 overflow-x-clip border-b-[3px] border-b-[#E66400] bg-white">
      <nav
        aria-label="Main navigation"
        className="flex h-[92px] w-full items-stretch justify-between lg:h-[112px] xl:h-[120px]"
      >
        {/* Left Section: White Background + Enlarged Logo */}
        <div className="flex shrink-0 items-center bg-white pl-3 pr-3 sm:pl-5 lg:pl-4 lg:pr-4 xl:pl-6 xl:pr-6">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center py-1 focus:outline-none"
          >
            <img
              src={bharatLogo}
              alt="Bharat Steel Furniture - An ISO 9001:2015 Certified Company"
              className="h-12 w-auto max-w-[260px] object-contain sm:h-14 sm:max-w-[340px] lg:h-[52px] lg:max-w-none xl:h-[66px] 2xl:h-[78px]"
            />
          </Link>
        </div>

        {/* Right Section (Desktop): Diagonal Split Rich Orange Panel */}
        <div
          className="hidden min-w-0 flex-1 items-center justify-end bg-[#E66400] pl-12 pr-4 lg:flex xl:pl-16 xl:pr-6 2xl:pl-20 2xl:pr-8"
          style={{ clipPath: 'polygon(40px 0, 100% 0, 100% 100%, 0 100%)' }}
        >
          <div className="flex items-center gap-4 xl:gap-6 2xl:gap-7">
            <ul className="flex items-center gap-3.5 xl:gap-5 2xl:gap-7">
              {navLinks.map((link) => {
                const isProducts = link.path === '/products';
                return (
                  <li
                    key={link.path}
                    onMouseEnter={isProducts ? openMegaMenu : undefined}
                    onMouseLeave={isProducts ? closeMegaMenu : undefined}
                  >
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      onClick={() => setIsMegaOpen(false)}
                      className={({ isActive }) =>
                        `group relative inline-flex items-center gap-1 py-2 text-[13.5px] font-bold tracking-[0.04em] text-white whitespace-nowrap transition-opacity duration-200 xl:text-[15px] 2xl:text-[16px] ${
                          isActive ? 'opacity-100' : 'opacity-95 hover:opacity-100'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span>{link.name}</span>
                          {isProducts && (
                            <svg
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                isMegaOpen ? 'rotate-180' : ''
                              }`}
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <polyline points="6 9 12 15 18 9" />
                            </svg>
                          )}
                          <span
                            className={`absolute bottom-0 left-0 h-[2.5px] w-full origin-left bg-white transition-transform duration-300 ease-out ${
                              isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                            }`}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>

            {/* GET QUOTE Button: White with Green Bottom-to-Top Fill on Hover */}
            <Link
              to="/contact"
              className="group relative ml-1 inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[4px] bg-white px-4 py-2.5 text-[13px] font-bold tracking-[0.06em] text-[#E66400] whitespace-nowrap xl:px-5 xl:py-2.5 xl:text-[14px] 2xl:px-6 2xl:py-3 2xl:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full bg-[#146C32] transition-transform duration-300 ease-out group-hover:translate-y-0"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                GET QUOTE
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile / Tablet Hamburger Button */}
        <div className="flex items-center pr-3 sm:pr-5 lg:hidden">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#E66400] text-white transition-colors duration-200 hover:bg-[#C95400]"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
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
              {isOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Desktop Full-Width Mega Menu for OUR PRODUCTS */}
      <div
        onMouseEnter={openMegaMenu}
        onMouseLeave={closeMegaMenu}
        className={`absolute top-full right-0 left-0 z-50 hidden border-b border-stone-200 bg-white shadow-xl transition-all duration-200 ease-out lg:block ${
          isMegaOpen
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 py-8 xl:px-8">
          <div className="grid grid-cols-4 gap-7">
            {megaMenuColumns.map((col) => (
              <div key={col.id} className="flex flex-col">
                {/* Category Heading + Thin Orange Underline */}
                <h3 className="text-[14px] font-bold tracking-[0.06em] text-[#1A232C] uppercase">
                  {col.title}
                </h3>
                <span className="mt-1.5 mb-3 h-[2px] w-12 bg-[#E66400]" />

                {/* Vertical Product Links */}
                <ul className="divide-y divide-stone-100">
                  {col.items.map((item) => (
                    <li key={item}>
                      <Link
                        to={
                          item === 'Railings Turnkey Project'
                            ? '/products/railing-turnkey-project'
                            : item === 'SS Benches'
                              ? '/products/ss-benches'
                              : item === 'SS Bus Shelter'
                                ? '/products/ss-bus-shelter'
                                : item === 'SS Dustbin'
                                  ? '/products/ss-dustbin'
                                  : item === 'SS Bicycle Stand'
                                    ? '/products/ss-bicycle-stand'
                                    : item === 'SS Bollards'
                                      ? '/products/ss-bollards'
                                      : item === 'SS Design Steel Furniture'
                                        ? '/products/ss-design-steel-furniture'
                                        : item === 'SS Safety Door And Frames'
                                          ? '/products/ss-safety-door-and-frames'
                                          : item === 'SS Drywall Stone Cladding Clamp'
                                            ? '/products/ss-drywall-stone-cladding-clamp'
                                            : item === 'Gratings'
                                              ? '/products/gratings'
                                              : item === 'Turnkey Projects'
                                                ? '/products/turnkey-projects'
                                                : item === 'Expansion Joint'
                                                  ? '/products/expansion-joint'
                                                  : item === 'Custom Fabrication'
                                                    ? '/products/custom-fabrication'
                                                    : item === 'SS Corner Guard'
                                                      ? '/products/ss-corner-guard'
                                                      : item === 'SS Planters'
                                                        ? '/products/ss-planters'
                                                        : item === 'Residential Railing'
                                                          ? '/products/residential-railing'
                                                          : item === 'SS Railing'
                                                            ? '/products/exterior-ss-railing'
                                                            : item === 'Facades'
                                                              ? '/products/facades'
                                                              : item === 'Canopies'
                                                                ? '/products/canopy'
                                                                : item === 'Pergola'
                                                                  ? '/products/pergolas'
                                                                  : item === 'SS Swing'
                                                                    ? '/products/ss-swings'
                                                                    : item === 'SS Cladding'
                                                            ? col.title === 'EXTERIOR PROJECTS'
                                                              ? '/products/exterior-ss-cladding'
                                                              : '/products/ss-cladding'
                                                            : item === 'PVD Design Furniture'
                                                              ? '/products/pvd-design-furniture'
                                                              : item === 'Metal Wall Art'
                                                                ? '/products/metal-wall-art'
                                                                : item === 'Water Jet Steel Design'
                                                                  ? '/products/water-jet-steel-design'
                                                                  : item === 'SS PVD Coated Screen And Partitions'
                                                                    ? '/products/pvd-coated-screens'
                                                                    : '/products'
                        }
                        onClick={() => setIsMegaOpen(false)}
                        className="group flex items-center gap-2 py-2 text-[13.5px] font-medium text-[#4A5562] transition-colors hover:text-[#E66400]"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[#E66400] transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          &rarr;
                        </span>
                        <span>{item}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Collapsible Menu */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden bg-[#E66400] transition-all duration-300 ease-in-out lg:hidden ${
          isOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-4 pt-3 pb-5 sm:px-6">
          {navLinks.map((link) =>
            link.path === '/products' ? (
              <div key={link.path}>
                <div className="flex items-center justify-between">
                  <NavLink
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex-1 rounded-[4px] border-l-4 px-3 py-2.5 text-[15px] font-bold tracking-[0.04em] text-white transition-colors duration-200 ${
                        isActive ? 'border-white bg-black/15' : 'border-transparent hover:bg-black/10'
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => setIsMobileProductsOpen((prev) => !prev)}
                    aria-label="Toggle product categories"
                    className="ml-2 rounded-[4px] px-3 py-2 text-sm font-bold text-white hover:bg-black/10"
                  >
                    {isMobileProductsOpen ? '−' : '+'}
                  </button>
                </div>

                {isMobileProductsOpen && (
                  <div className="mt-1 ml-4 space-y-1 border-l border-white/30 pl-3">
                    {megaMenuColumns.map((col) => (
                      <Link
                        key={col.id}
                        to="/products"
                        onClick={() => setIsOpen(false)}
                        className="block py-1.5 text-[13.5px] font-semibold text-white/90 hover:text-white"
                      >
                        &rarr; {col.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-[4px] border-l-4 px-3 py-2.5 text-[15px] font-bold tracking-[0.04em] text-white transition-colors duration-200 ${
                    isActive
                      ? 'border-white bg-black/15'
                      : 'border-transparent hover:bg-black/10'
                  }`
                }
              >
                {link.name}
              </NavLink>
            )
          )}

          <div className="pt-3">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="group relative flex w-full items-center justify-center overflow-hidden rounded-[4px] bg-white px-5 py-3 text-[15px] font-bold tracking-[0.06em] text-[#E66400]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full bg-[#146C32] transition-transform duration-300 ease-out group-hover:translate-y-0"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                GET QUOTE
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
