import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob('../assets/All Products/SS BYCYCLE STAND/*.webp', {
  eager: true,
  import: 'default',
});

const ssBicycleStandImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Bicycle Stand ${num} by Bharat Steel Furniture`,
      label: `SS Bicycle Stand ${num}`,
    };
  });

export default function SSBicycleStand() {
  return (
    <CategoryGalleryPage
      title="SS BICYCLE STAND"
      breadcrumbLabel="SS Bicycle Stand"
      images={ssBicycleStandImages}
    />
  );
}
