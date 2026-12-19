import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/ss swings/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssSwingsImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Swings ${num} by Bharat Steel Furniture`,
      label: `SS Swings ${num}`,
    };
  });

export default function SSSwings() {
  return (
    <CategoryGalleryPage
      title="SS SWINGS"
      breadcrumbLabel="SS Swings"
      images={ssSwingsImages}
    />
  );
}
