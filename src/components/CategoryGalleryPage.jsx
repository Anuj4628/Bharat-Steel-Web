import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/productCategories';

export default function CategoryGalleryPage({ title, breadcrumbLabel, images }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const { pathname } = useLocation();

  const currentCategory =
    PRODUCT_CATEGORIES.find((cat) => cat.path === pathname) || {
      title: breadcrumbLabel,
      overview:
        'Precision-engineered stainless steel solutions crafted for durability, clean architectural aesthetics, and dependable performance across commercial, institutional, and residential projects.',
      features: [
        'Modern Architectural Design',
        'Durable & High-Quality Materials',
        'Customization Options',
        'Suitable for Commercial and Residential Applications',
      ],
    };

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(
    (e) => {
      e?.stopPropagation();
      setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
    },
    [images.length]
  );

  const showNext = useCallback(
    (e) => {
      e?.stopPropagation();
      setSelectedIndex((prev) => (prev + 1) % images.length);
    },
    [images.length]
  );

  useEffect(() => {
    const pageTitle =
      currentCategory.seoTitle ||
      `Best ${breadcrumbLabel} in Mumbai | Bharat Steel Furniture`;
    const pageDescription =
      currentCategory.metaDescription || currentCategory.overview;
    const canonicalUrl = `${window.location.origin}${pathname}`;

    document.title = pageTitle;

    const setMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('name', 'description', pageDescription);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDescription);
    setMeta('property', 'og:url', canonicalUrl);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const ldJsonId = 'product-category-jsonld';
    let scriptEl = document.getElementById(ldJsonId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = ldJsonId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${window.location.origin}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Our Products',
              item: `${window.location.origin}/products`,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: breadcrumbLabel,
              item: canonicalUrl,
            },
          ],
        },
        {
          '@type': 'Product',
          name: `Best ${breadcrumbLabel} in Mumbai`,
          description: pageDescription,
          brand: {
            '@type': 'Brand',
            name: 'Bharat Steel Furniture',
          },
          url: canonicalUrl,
        },
      ],
    });
  }, [breadcrumbLabel, currentCategory, pathname]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <div className="bg-[#F8F8F5] py-10 font-['Manrope',sans-serif] text-[#20272B] sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* A. Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#626B68]"
        >
          <Link to="/" className="transition-colors hover:text-[#E87500]">
            Home
          </Link>
          <span aria-hidden="true" className="text-stone-400">
            /
          </span>
          <Link to="/products" className="transition-colors hover:text-[#E87500]">
            Our Products
          </Link>
          <span aria-hidden="true" className="text-stone-400">
            /
          </span>
          <span className="font-semibold text-[#123D2D]">{breadcrumbLabel}</span>
        </nav>

        {/* B. Two-Column Layout: Left (Intro + Gallery) & Right (Sticky Green Sidebar) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* LEFT SECTION: Product Introduction + Product Image Gallery */}
          <div className="lg:col-span-8">
            {/* Product Introduction */}
            <section className="rounded-[8px] border border-stone-200/80 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
              <h1 className="font-['Oswald',sans-serif] text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.04] font-bold tracking-[0.02em] text-[#20272B] uppercase">
                {title}
              </h1>
              <div className="mt-3.5 h-[3px] w-16 bg-[#E87500]" />

              <div className="mt-7">
                <h2 className="font-['Oswald',sans-serif] text-[13px] font-bold tracking-[0.16em] text-[#E87500] uppercase">
                  Product Overview
                </h2>
                <p className="mt-2.5 text-[15.5px] leading-[1.8] text-[#626B68] sm:text-[16px]">
                  {currentCategory.overview}
                </p>
              </div>

              <div className="mt-8 border-t border-stone-100 pt-7">
                <h2 className="font-['Oswald',sans-serif] text-[13px] font-bold tracking-[0.16em] text-[#123D2D] uppercase">
                  Key Features
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {currentCategory.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 rounded-[6px] border border-stone-200/80 bg-[#F8F8F5] px-4 py-3 text-[14px] font-medium text-[#20272B] transition-colors hover:border-[#123D2D]/30"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E87500]/12 text-[#E87500]">
                        <svg
                          className="h-3.5 w-3.5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.704 5.29a1 1 0 010 1.42l-7.2 7.2a1 1 0 01-1.414 0l-3.2-3.2a1 1 0 111.414-1.42l2.493 2.494 6.493-6.494a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </span>
                      <span className="leading-[1.45]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* C. Product Gallery Section */}
            <section className="mt-10">
              <div className="mb-7 flex flex-col justify-between gap-2 border-b border-stone-200 pb-4 sm:flex-row sm:items-end">
                <div>
                  <h2 className="font-['Oswald',sans-serif] text-[clamp(1.6rem,2.6vw,2.1rem)] font-bold tracking-[0.02em] text-[#20272B] uppercase">
                    Our Product Collection
                  </h2>
                  <p className="mt-1 text-[14.5px] text-[#626B68]">
                    Explore our range of designs and solutions.
                  </p>
                </div>
                <span className="text-[12.5px] font-semibold tracking-[0.08em] text-[#123D2D] uppercase">
                  {images.length} {images.length === 1 ? 'Design' : 'Designs'} Available
                </span>
              </div>

              {/* Responsive Product Grid */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {images.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="group flex flex-col overflow-hidden rounded-[8px] border border-stone-200/90 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E87500]/70 hover:shadow-lg focus:outline-none"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F0F1ED]">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-[#0C2B20]/0 transition-colors duration-300 group-hover:bg-[#0C2B20]/10" />
                    </div>
                    <div className="flex items-center justify-between border-t border-stone-100 bg-white px-4 py-3.5">
                      <span className="font-['Oswald',sans-serif] text-[17px] font-bold tracking-[0.02em] text-[#20272B] uppercase transition-colors group-hover:text-[#123D2D]">
                        {item.label}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-[4px] bg-[#F0F1ED] px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] text-[#E87500] uppercase transition-all duration-200 group-hover:bg-[#E87500] group-hover:text-white">
                        Preview
                        <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                          &rarr;
                        </span>
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT SECTION: Sticky Green Product Navigation Sidebar */}
          <aside className="lg:sticky lg:top-[132px] lg:col-span-4">
            <div className="overflow-hidden rounded-[8px] bg-[#123D2D] text-white shadow-lg">
              <div className="border-b border-white/15 bg-[#0C2B20] px-6 py-4">
                <h2 className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.07em] text-white uppercase">
                  Explore Our Products
                </h2>
              </div>

              <nav
                aria-label="Product categories"
                className="max-h-[340px] divide-y divide-white/10 overflow-y-auto px-3 py-2"
              >
                {PRODUCT_CATEGORIES.map((cat) => {
                  const isActive = cat.path === pathname;
                  return (
                    <Link
                      key={cat.path}
                      to={cat.path}
                      className={`group flex items-center justify-between rounded-[5px] px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-200 ${
                        isActive
                          ? 'bg-[#E87500] font-semibold text-white shadow-xs'
                          : 'text-white/85 hover:bg-white/10 hover:pl-4.5 hover:text-white'
                      }`}
                    >
                      <span>{cat.title}</span>
                      <span
                        aria-hidden="true"
                        className={`text-[13px] transition-transform duration-200 ${
                          isActive
                            ? 'text-white'
                            : 'text-[#E87500] group-hover:translate-x-0.5'
                        }`}
                      >
                        &rarr;
                      </span>
                    </Link>
                  );
                })}
              </nav>

              {/* Enquiry Section Inside Green Sidebar */}
              <div className="border-t border-white/15 bg-[#0C2B20] px-6 py-5">
                <h3 className="font-['Oswald',sans-serif] text-[16px] font-bold tracking-[0.06em] text-white uppercase">
                  Need a Custom Solution?
                </h3>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-white/80">
                  Looking for the right product for your project? Get in touch with our team for product details and customized requirements.
                </p>
                <Link
                  to={`/contact?product=${encodeURIComponent(breadcrumbLabel)}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-[5px] bg-[#E87500] px-4 py-2.5 font-['Oswald',sans-serif] text-[14px] font-bold tracking-[0.08em] text-white uppercase shadow-xs transition-colors hover:bg-[#cf6800]"
                >
                  Request an Enquiry &rarr;
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[selectedIndex].label}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close preview"
            className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl font-bold text-white transition-colors hover:bg-[#E87500]"
          >
            &times;
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous image"
              className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl font-bold text-white transition-colors hover:bg-[#E87500] sm:left-6"
            >
              &#8249;
            </button>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] max-w-5xl flex-col items-center"
          >
            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              className="max-h-[78vh] w-auto rounded-[4px] object-contain shadow-2xl"
            />
            <div className="mt-3 flex items-center gap-4 text-center">
              <span className="font-['Oswald',sans-serif] text-lg font-bold tracking-wide text-white uppercase">
                {images[selectedIndex].label}
              </span>
              <span className="text-xs font-medium text-white/70">
                {selectedIndex + 1} / {images.length}
              </span>
            </div>
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-2xl font-bold text-white transition-colors hover:bg-[#E87500] sm:right-6"
            >
              &#8250;
            </button>
          )}
        </div>
      )}
    </div>
  );
}
