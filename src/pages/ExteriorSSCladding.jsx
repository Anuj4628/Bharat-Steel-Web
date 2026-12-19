import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Exterior ss cladding/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const exteriorSSCladdingImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Exterior SS Cladding ${num} by Bharat Steel Furniture`,
      label: `Exterior SS Cladding ${num}`,
    };
  });

export default function ExteriorSSCladding() {
  return (
    <CategoryGalleryPage
      title="EXTERIOR SS CLADDING"
      breadcrumbLabel="Exterior SS Cladding"
      images={exteriorSSCladdingImages}
    />
  );
}
