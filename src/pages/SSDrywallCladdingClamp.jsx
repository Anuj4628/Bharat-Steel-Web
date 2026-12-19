import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/SS Drywall Cladding Clamp/*.webp',
  {
    eager: true,
    import: 'default',
  }
);

const ssDrywallClampImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Drywall Cladding Clamp ${num} by Bharat Steel Furniture`,
      label: `SS Drywall Cladding Clamp ${num}`,
    };
  });

export default function SSDrywallCladdingClamp() {
  return (
    <CategoryGalleryPage
      title="SS DRYWALL CLADDING CLAMP"
      breadcrumbLabel="SS Drywall Cladding Clamp"
      images={ssDrywallClampImages}
    />
  );
}
