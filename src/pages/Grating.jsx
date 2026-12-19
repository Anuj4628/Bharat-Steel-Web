import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob('../assets/All Products/Grating/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const gratingImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Grating ${num} by Bharat Steel Furniture`,
      label: `Grating ${num}`,
    };
  });

export default function Grating() {
  return (
    <CategoryGalleryPage
      title="GRATING"
      breadcrumbLabel="Grating"
      images={gratingImages}
    />
  );
}
