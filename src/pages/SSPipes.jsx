import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/SS Pipes/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssPipesImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Pipes ${num} by Bharat Steel Furniture`,
      label: `SS Pipes ${num}`,
    };
  });

export default function SSPipes() {
  return (
    <CategoryGalleryPage
      title="SS PIPES"
      breadcrumbLabel="SS Pipes"
      images={ssPipesImages}
    />
  );
}
