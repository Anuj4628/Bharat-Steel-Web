import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob('../assets/All Products/SS DESIGN STEEL FURNITURE/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const ssDesignSteelFurnitureImages = Object.entries(imageModules)
  .sort(([a], [b]) => {
    const aExtra = a.includes('-extra-');
    const bExtra = b.includes('-extra-');
    if (aExtra !== bExtra) return aExtra ? -1 : 1;
    return a.localeCompare(b, undefined, { numeric: true });
  })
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
