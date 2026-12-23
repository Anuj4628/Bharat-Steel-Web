import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/SS Swimming Pool Railings/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssPoolRailingsImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Swimming Pool Railing ${num} by Bharat Steel Furniture`,
      label: `SS Pool Railing ${num}`,
    };
  });

export default function SSSwimmingPoolRailings() {
  return (
    <CategoryGalleryPage
      title="SS SWIMMING POOL RAILINGS"
      breadcrumbLabel="SS Swimming Pool Railings"
      images={ssPoolRailingsImages}
    />
  );
}
