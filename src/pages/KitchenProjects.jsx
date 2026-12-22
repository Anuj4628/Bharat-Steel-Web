import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Kitchen Projects/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const kitchenProjectsImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Kitchen Project ${num} by Bharat Steel Furniture`,
      label: `Kitchen Project ${num}`,
    };
  });

export default function KitchenProjects() {
  return (
    <CategoryGalleryPage
      title="KITCHEN PROJECTS"
      breadcrumbLabel="Kitchen Projects"
      images={kitchenProjectsImages}
    />
  );
}
