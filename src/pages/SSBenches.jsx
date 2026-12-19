import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob('../assets/All Products/SS BENCHES/*.webp', {
  eager: true,
  import: 'default',
});

const ssBenchesImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Bench ${num} by Bharat Steel Furniture`,
      label: `SS Bench ${num}`,
    };
  });

export default function SSBenches() {
  return (
    <CategoryGalleryPage
      title="SS BENCHES"
      breadcrumbLabel="SS Benches"
      images={ssBenchesImages}
    />
  );
}
