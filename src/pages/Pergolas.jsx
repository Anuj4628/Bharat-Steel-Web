import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/exteriror Pergolas/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const pergolasImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Pergolas ${num} by Bharat Steel Furniture`,
      label: `Pergolas ${num}`,
    };
  });

export default function Pergolas() {
  return (
    <CategoryGalleryPage
      title="PERGOLAS"
      breadcrumbLabel="Pergolas"
      images={pergolasImages}
    />
  );
}
