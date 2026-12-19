import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/ss planters/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssPlantersImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Planter ${num} by Bharat Steel Furniture`,
      label: `SS Planter ${num}`,
    };
  });

export default function SSPlanters() {
  return (
    <CategoryGalleryPage
      title="SS PLANTERS"
      breadcrumbLabel="SS Planters"
      images={ssPlantersImages}
    />
  );
}
