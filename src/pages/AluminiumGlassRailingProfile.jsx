import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Aluminium Glass Railing Profile/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const aluminiumGlassRailingImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Aluminium Glass Railing Profile ${num} by Bharat Steel Furniture`,
      label: `Aluminium Glass Railing Profile ${num}`,
    };
  });

export default function AluminiumGlassRailingProfile() {
  return (
    <CategoryGalleryPage
      title="ALUMINIUM GLASS RAILING PROFILE"
      breadcrumbLabel="Aluminium Glass Railing Profile"
      images={aluminiumGlassRailingImages}
    />
  );
}
