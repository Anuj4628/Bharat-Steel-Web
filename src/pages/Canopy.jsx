import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/canopy/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const canopyImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Canopy ${num} by Bharat Steel Furniture`,
      label: `Canopy ${num}`,
    };
  });

export default function Canopy() {
  return (
    <CategoryGalleryPage
      title="CANOPY"
      breadcrumbLabel="Canopy"
      images={canopyImages}
    />
  );
}
