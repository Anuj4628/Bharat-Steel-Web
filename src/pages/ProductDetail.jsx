import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products';

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="bg-[#F4F2EC] py-20 font-['Manrope',sans-serif]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="font-['Oswald',sans-serif] text-[36px] font-bold text-[#1A232C] uppercase">
            Product Not Found
          </h1>
          <p className="mt-3 text-[16px] text-[#4A5562]">
            The requested product could not be found.
          </p>
          <Link
            to="/products"
            className="mt-6 inline-flex items-center rounded-[4px] bg-[#E66400] px-6 py-3 text-[14px] font-bold tracking-[0.05em] text-white uppercase hover:bg-[#C95400]"
          >
            Back to Our Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F2EC] py-12 font-['Manrope',sans-serif] sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] text-[#163828] uppercase transition-colors hover:text-[#E66400]"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          <span>Back to Our Products</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Product Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[4px] border-2 border-[#163828] bg-white shadow-md">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6">
            <span className="text-[12px] font-bold tracking-[0.14em] text-[#146C32] uppercase">
              {product.category}
            </span>
            <h1 className="mt-2 font-['Oswald',sans-serif] text-[clamp(2.25rem,4vw,3.5rem)] leading-tight font-bold text-[#1A232C] uppercase">
              {product.name}
            </h1>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#424D57]">
              {product.description}
            </p>

            {/* Applications */}
            <div className="mt-7 rounded-[4px] border border-stone-200 bg-white p-5">
              <h2 className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.03em] text-[#1A232C] uppercase">
                Key Applications
              </h2>
              <ul className="mt-3 space-y-2">
                {product.applications.map((app) => (
                  <li key={app} className="flex items-center gap-2.5 text-[14px] text-[#4A5562]">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#E66400]" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-[4px] bg-[#E66400] px-7 py-3.5 text-[14px] font-bold tracking-[0.06em] text-white uppercase transition-colors duration-200 hover:bg-[#C95400]"
              >
                Enquire Now
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-[4px] border border-[#1A232C]/30 bg-white px-6 py-3.5 text-[14px] font-bold tracking-[0.05em] text-[#1A232C] uppercase transition-colors duration-200 hover:border-[#1A232C] hover:bg-[#1A232C] hover:text-white"
              >
                All Products
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
