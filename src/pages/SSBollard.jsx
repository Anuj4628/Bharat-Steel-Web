import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob('../assets/All Products/SS Bollard/*.webp', {
  eager: true,
  import: 'default',
});

const ssBollardImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Bollard ${num} by Bharat Steel Furniture`,
      label: `SS Bollard ${num}`,
    };
  });

export default function SSBollard() {
  return (
    <CategoryGalleryPage
      title="SS BOLLARD"
      breadcrumbLabel="SS Bollard"
      images={ssBollardImages}
    />
  );
}
