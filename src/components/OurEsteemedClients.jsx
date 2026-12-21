const logoModules = import.meta.glob(
  '../assets/our client/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const clientLogos = Object.entries(logoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => ({
    id: index + 1,
    src,
    alt: `Esteemed Client ${index + 1} - Bharat Steel Furniture`,
  }));

export default function OurEsteemedClients() {
  if (clientLogos.length === 0) return null;

  return (
    <section
      aria-label="Our Esteemed Clients"
      className="flex min-h-[45vh] flex-col justify-center bg-[#E87500] py-14 font-['Manrope',sans-serif] sm:py-18 lg:min-h-[50vh] lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-white/80" />
            <span className="text-[12px] font-bold tracking-[0.16em] text-white/95 uppercase sm:text-[13px]">
              Trusted by Leading Names Across Industries
            </span>
            <span className="h-[2px] w-8 bg-white/80" />
          </div>

          <h2 className="font-['Oswald',sans-serif] text-[clamp(2.2rem,4.2vw,3.4rem)] leading-[1.04] font-bold tracking-[0.02em] text-white uppercase">
            OUR ESTEEMED CLIENTS
          </h2>
        </div>
      </div>

      {/* Continuous Right-to-Left Infinite Marquee */}
      <div className="clients-marquee-wrapper relative w-full overflow-hidden">
        <div className="clients-marquee-track flex w-max items-center">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8 lg:gap-10 lg:pr-10"
            >
              {clientLogos.map((logo) => (
                <div
                  key={`${dupIndex}-${logo.id}`}
                  className="flex h-32 w-56 shrink-0 items-center justify-center rounded-[8px] bg-white p-3 transition-transform duration-200 hover:-translate-y-0.5 sm:h-36 sm:w-64 sm:p-4 lg:h-44 lg:w-76"
                >
                  <img
                    src={logo.src}
                    alt={dupIndex === 0 ? logo.alt : ''}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
