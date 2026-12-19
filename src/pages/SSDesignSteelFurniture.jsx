import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob('../assets/All Products/SS DESIGN STEEL FURNITURE/*.webp', {
  eager: true,
  import: 'default',
});

const ssDesignSteelFurnitureImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Design Steel Furniture ${num} by Bharat Steel Furniture`,
      label: `SS Design Steel Furniture ${num}`,
    };
  });

export default function SSDesignSteelFurniture() {
  return (
    <CategoryGalleryPage
      title="SS DESIGN STEEL FURNITURE"
      breadcrumbLabel="SS Design Steel Furniture"
      images={ssDesignSteelFurnitureImages}
    />
  );
}
