import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function CategoryGalleryPage({ title, breadcrumbLabel, images }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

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
    <div className="bg-white py-12 font-['Manrope',sans-serif] sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#4A5562]">
          <Link to="/" className="transition-colors hover:text-[#E66400]">
            Home
          </Link>
          <span aria-hidden="true" className="text-stone-400">/</span>
          <Link to="/products" className="transition-colors hover:text-[#E66400]">
            Our Products
          </Link>
          <span aria-hidden="true" className="text-stone-400">/</span>
          <span className="font-semibold text-[#163828]">{breadcrumbLabel}</span>
        </nav>

        {/* Page Heading */}
        <div className="mb-10 border-b border-stone-200 pb-6 sm:mb-12">
          <h1 className="font-['Oswald',sans-serif] text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.04] font-bold tracking-[0.01em] text-[#1A232C] uppercase">
            {title}
          </h1>
          <div className="mt-3 h-[3px] w-16 bg-[#E66400]" />
        </div>

        {/* Responsive 3-Column Product Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((item, idx) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-[4px] border border-stone-200 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#E66400]/60 hover:shadow-md focus:outline-none"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between border-t border-stone-100 px-5 py-3.5">
                <span className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.02em] text-[#1A232C] uppercase transition-colors group-hover:text-[#E66400]">
                  {item.label}
                </span>
                <span className="text-[12px] font-bold tracking-[0.06em] text-[#E66400] uppercase">
                  Preview &rarr;
                </span>
              </div>
            </button>
          ))}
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
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-xl font-bold text-white transition-colors hover:bg-[#E66400]"
          >
            &times;
          </button>

          <button
            type="button"
            onClick={showPrev}
            aria-label="Previous image"
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#E66400] sm:left-6"
          >
            &#8249;
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-4xl overflow-hidden rounded-[4px] bg-white shadow-2xl"
          >
            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              className="max-h-[75vh] w-auto object-contain"
            />
            <div className="flex items-center justify-between border-t border-stone-200 px-5 py-3">
              <span className="font-['Oswald',sans-serif] text-[18px] font-bold text-[#1A232C] uppercase">
                {images[selectedIndex].label}
              </span>
              <span className="text-[13px] font-semibold text-[#4A5562]">
                {selectedIndex + 1} / {images.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#E66400] sm:right-6"
          >
            &#8250;
          </button>
        </div>
      )}
    </div>
  );
}
