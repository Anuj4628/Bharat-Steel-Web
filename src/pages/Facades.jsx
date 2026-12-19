import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Facades/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const facadesImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Facades ${num} by Bharat Steel Furniture`,
      label: `Facades ${num}`,
    };
  });

export default function Facades() {
  return (
    <CategoryGalleryPage
      title="FACADES"
      breadcrumbLabel="Facades"
      images={facadesImages}
    />
  );
}
