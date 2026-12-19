import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/SS Corner Guards/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssCornerGuardsImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Corner Guard ${num} by Bharat Steel Furniture`,
      label: `SS Corner Guard ${num}`,
    };
  });

export default function SSCornerGuards() {
  return (
    <CategoryGalleryPage
      title="SS CORNER GUARDS"
      breadcrumbLabel="SS Corner Guards"
      images={ssCornerGuardsImages}
    />
  );
}
