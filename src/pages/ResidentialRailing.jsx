import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/residential railing/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const residentialRailingImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Residential Railing ${num} by Bharat Steel Furniture`,
      label: `Residential Railing ${num}`,
    };
  });

export default function ResidentialRailing() {
  return (
    <CategoryGalleryPage
      title="RESIDENTIAL RAILING"
      breadcrumbLabel="Residential Railing"
      images={residentialRailingImages}
    />
  );
}
