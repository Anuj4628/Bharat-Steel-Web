import { useState } from 'react';
import { Link } from 'react-router-dom';
import bharatLogo from '../assets/logo/bharat-logo.png';
import { contactConfig } from '../data/contactConfig';

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Industries We Serve', path: '/#industries' },
  { name: 'Our Service Areas', path: '/#service-areas' },
  { name: 'Contact Us', path: '/contact' },
];

const serviceLinks = [
  'Custom Fabrication',
  'Precision Cutting & Sizing',
  'Welding & Assembly',
  'Surface Finishing & Polishing',
  'Design & Technical Coordination',
  'Project & Delivery Support',
];

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access denied
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${value}`}
      title={copied ? 'Copied!' : `Copy ${value}`}
      className="inline-flex shrink-0 items-center gap-1 rounded-[3px] px-1.5 py-0.5 text-[11px] font-semibold text-stone-300 transition-colors hover:bg-white/10 hover:text-[#FF8C38]"
    >
      {copied ? (
        <span className="text-[#FF8C38]">Copied!</span>
      ) : (
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      )}
    </button>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0F291D] font-['Manrope',sans-serif] text-stone-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 – Company */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block rounded-[4px] bg-white px-3.5 py-2.5 shadow-xs"
            >
              <img
                src={bharatLogo}
                alt="Bharat Steel Furniture - An ISO 9001:2015 Certified Company"
                className="h-12 w-auto object-contain sm:h-14"
              />
            </Link>

            <p className="mt-4 max-w-sm text-[14px] leading-[1.7] text-stone-300">
              Bharat Steel Furniture delivers precision-engineered stainless steel furniture,
              architectural railings, steel grilling, and structural fabrication solutions across
              residential, commercial, and infrastructure sectors.
            </p>
          </div>

          {/* Column 2 – Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.04em] text-[#F4F2EC] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-stone-300 transition-colors hover:text-[#FF8C38]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.04em] text-[#F4F2EC] uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-stone-300 transition-colors hover:text-[#FF8C38]"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.04em] text-[#F4F2EC] uppercase">
              Contact Information
            </h3>

            <div className="mt-4 space-y-3 text-[13.5px] leading-[1.6] text-stone-300">
              <p>
                <span className="font-semibold text-white">Contact Person:</span>{' '}
                {contactConfig.contactPerson}
              </p>

              <div>
                <p className="font-semibold text-white">Registered Office:</p>
                <p>{contactConfig.companyName}</p>
                {contactConfig.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div>
                <p className="font-semibold text-white">Phone:</p>
                <ul className="mt-1 space-y-1">
                  {contactConfig.phones.map((phone) => (
                    <li key={phone.value} className="flex items-center gap-1.5">
                      <a
                        href={`tel:${phone.value}`}
                        className="transition-colors hover:text-[#FF8C38]"
                      >
                        {phone.display}
                      </a>
                      <CopyButton value={phone.display} />
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-white">Email:</p>
                <ul className="mt-1 space-y-1">
                  {contactConfig.emails.map((email) => (
                    <li key={email} className="flex items-center gap-1.5">
                      <a
                        href={`mailto:${email}`}
                        className="truncate transition-colors hover:text-[#FF8C38]"
                      >
                        {email}
                      </a>
                      <CopyButton value={email} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#0A1E15] py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-[13px] text-stone-400 sm:flex-row sm:px-6 lg:px-8">
          <span>
            &copy; {new Date().getFullYear()} {contactConfig.companyName}. All rights reserved.
          </span>
          <span className="text-[12px] font-medium tracking-[0.08em] text-stone-400 uppercase">
            SEO &amp; DESIGN BY{' '}
            <a
              href="https://sunmargindia.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FF8C38] transition-colors hover:text-white"
            >
              SUNMARG INDIA
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
