import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/PVD DESIGN FURNITURE/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const pvdDesignFurnitureImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `PVD Design Furniture ${num} by Bharat Steel Furniture`,
      label: `PVD Design Furniture ${num}`,
    };
  });

export default function PVDDesignFurniture() {
  return (
    <CategoryGalleryPage
      title="PVD DESIGN FURNITURE"
      breadcrumbLabel="PVD Design Furniture"
      images={pvdDesignFurnitureImages}
    />
  );
}
