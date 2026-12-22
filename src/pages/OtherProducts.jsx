import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Other Products/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const otherProductsImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Other Stainless Steel Products ${num} by Bharat Steel Furniture`,
      label: `Other Products ${num}`,
    };
  });

export default function OtherProducts() {
  return (
    <CategoryGalleryPage
      title="OTHER PRODUCTS"
      breadcrumbLabel="Other Products"
      images={otherProductsImages}
    />
  );
}
