import { Link } from 'react-router-dom';
import { PRODUCT_ROUTE_BY_MENU_ITEM } from '../data/productCategories';

const allProductImages = import.meta.glob(
  '../assets/All Products/**/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const PRODUCT_SECTIONS = [
  {
    id: 'steel-products',
    title: 'Steel Products',
    items: [
      { name: 'Railings Turnkey Project', folder: 'Railing turnkey project' },
      { name: 'SS Benches', folder: 'SS BENCHES' },
      { name: 'SS Dustbin', folder: 'SS DUSTBIN' },
      { name: 'SS Bicycle Stand', folder: 'SS BYCYCLE STAND' },
      { name: 'SS Bollards', folder: 'SS Bollard' },
      { name: 'SS Bus Shelter', folder: 'SS BUS STOP SHELTER' },
      { name: 'SS Design Steel Furniture', folder: 'SS DESIGN STEEL FURNITURE' },
      { name: 'SS Safety Door And Frames', folder: 'SS SAFTEY DOOR AND FRAME' },
      { name: 'SS Drywall Stone Cladding Clamp', folder: 'SS Drywall Cladding Clamp' },
      { name: 'SS Pipes', folder: 'SS Pipes' },
      { name: 'SS Swimming Pool Railings', folder: 'SS Swimming Pool Railings' },
    ],
  },
  {
    id: 'industrial-projects',
    title: 'Industrial Projects',
    items: [
      { name: 'Gratings', folder: 'Grating' },
      { name: 'Turnkey Projects', folder: 'Turnkey project' },
      { name: 'Expansion Joint', folder: 'expansion joints' },
      { name: 'Custom Fabrication', folder: 'custom fabrication' },
      { name: 'SS Corner Guard', folder: 'SS Corner Guards' },
      { name: 'Aluminium Glass Railing Profile', folder: 'Aluminium Glass Railing Profile' },
    ],
  },
  {
    id: 'interior-projects',
    title: 'Interior Projects',
    items: [
      { name: 'SS Planters', folder: 'ss planters' },
      { name: 'Residential Railing', folder: 'residential railing' },
      { name: 'SS Cladding', folder: 'SS CLADDING' },
      { name: 'PVD Design Furniture', folder: 'PVD DESIGN FURNITURE' },
      { name: 'Metal Wall Art', folder: 'Metal wall art' },
      { name: 'Water Jet Steel Design', folder: 'Water Jet Steel Design' },
      { name: 'SS PVD Coated Screen And Partitions', folder: 'PVD Coated Screens & Partitions' },
      { name: 'Kitchen Projects', folder: 'Kitchen Projects' },
      { name: 'Other Products', folder: 'Other Products' },
    ],
  },
  {
    id: 'exterior-projects',
    title: 'Exterior Projects',
    items: [
      { name: 'SS Cladding', folder: 'Exterior ss cladding' },
      { name: 'SS Railing', folder: 'exterior ss railing' },
      { name: 'Facades', folder: 'Facades' },
      { name: 'Canopies', folder: 'canopy' },
      { name: 'SS Benches', folder: 'SS BENCHES' },
      { name: 'Pergola', folder: 'exteriror Pergolas' },
      { name: 'SS Swing', folder: 'ss swings' },
      { name: 'Sliding Window', folder: 'Sliding Window' },
    ],
  },
];

function getRepresentativeImage(folder) {
  const prefix = `../assets/All Products/${folder}/`;
  const matches = Object.entries(allProductImages)
    .filter(([path]) => path.startsWith(prefix))
    .sort(([a], [b]) => {
      const aExtra = a.includes('-extra-');
      const bExtra = b.includes('-extra-');
      if (aExtra !== bExtra) return aExtra ? -1 : 1;
      return a.localeCompare(b, undefined, { numeric: true });
    });

  return matches.length > 0 ? matches[0][1] : null;
}

export default function Products() {
  return (
    <div className="bg-white font-['Manrope',sans-serif]">
      {/* Header */}
      <section className="border-b border-stone-200 bg-[#F4F2EC] py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[3px] w-8 bg-[#E66400]" />
            <span className="text-[12px] font-bold tracking-[0.16em] text-[#163828] uppercase sm:text-[13px]">
              Complete Product Range
            </span>
            <span className="h-[3px] w-8 bg-[#E66400]" />
          </div>

          <h1 className="font-['Oswald',sans-serif] text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[1.04] font-bold tracking-[0.01em] text-[#163828] uppercase">
            OUR PRODUCTS
          </h1>

          <p className="mx-auto mt-3.5 max-w-2xl text-[15px] leading-[1.7] font-medium text-[#4A5562] sm:text-[16px]">
            Explore our complete range of stainless steel furniture, architectural railings,
            facades, industrial fabrication, and interior &amp; exterior solutions.
          </p>
        </div>
      </section>

      {/* All 4 Category Sections */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-[1440px] space-y-16 px-4 sm:px-6 lg:px-8">
          {PRODUCT_SECTIONS.map((section) => (
            <div key={section.id} id={section.id}>
              {/* Section Heading */}
              <div className="mb-7 flex items-center justify-between border-b border-stone-200 pb-3">
                <div>
                  <h2 className="font-['Oswald',sans-serif] text-2xl font-bold tracking-[0.03em] text-[#163828] uppercase sm:text-3xl">
                    {section.title}
                  </h2>
                  <span className="mt-1.5 block h-[3px] w-14 bg-[#E66400]" />
                </div>
                <span className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                  {section.items.length} Products
                </span>
              </div>

              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {section.items.map((item) => {
                  const targetUrl =
                    PRODUCT_ROUTE_BY_MENU_ITEM[item.name] || '/products';
                  const imgSrc = getRepresentativeImage(item.folder);

                  return (
                    <Link
                      key={`${section.id}-${item.name}`}
                      to={targetUrl}
                      className="group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E66400]/50 hover:shadow-md"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                        {imgSrc ? (
                          <img
                            src={imgSrc}
                            alt={item.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-stone-400">
                            Image Coming Soon
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 px-4 py-3.5">
                        <h3 className="text-[15px] font-bold text-[#1A232C] transition-colors group-hover:text-[#E66400]">
                          {item.name}
                        </h3>
                        <span
                          aria-hidden="true"
                          className="text-sm font-bold text-[#E66400] transition-transform duration-200 group-hover:translate-x-0.5"
                        >
                          &rarr;
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
