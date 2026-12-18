import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import bharatLogo from '../assets/logo/bharat-logo.png';
import { navLinks } from '../data/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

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
              {navLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    className={({ isActive }) =>
                      `group relative inline-flex items-center py-2 text-[13.5px] font-bold tracking-[0.04em] text-white whitespace-nowrap transition-opacity duration-200 xl:text-[15px] 2xl:text-[16px] ${
                        isActive ? 'opacity-100' : 'opacity-95 hover:opacity-100'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.name}</span>
                        <span
                          className={`absolute bottom-0 left-0 h-[2.5px] w-full origin-left bg-white transition-transform duration-300 ease-out ${
                            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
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

      {/* Mobile / Tablet Collapsible Menu */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden bg-[#E66400] transition-all duration-300 ease-in-out lg:hidden ${
          isOpen ? 'max-h-[460px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="space-y-1 px-4 pt-3 pb-5 sm:px-6">
          {navLinks.map((link) => (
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
          ))}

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
