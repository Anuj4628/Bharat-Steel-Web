import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/custom fabrication/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const customFabricationImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Custom Fabrication ${num} by Bharat Steel Furniture`,
      label: `Custom Fabrication ${num}`,
    };
  });

export default function CustomFabrication() {
  return (
    <CategoryGalleryPage
      title="CUSTOM FABRICATION"
      breadcrumbLabel="Custom Fabrication"
      images={customFabricationImages}
    />
  );
}
