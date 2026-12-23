import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/exterior ss railing/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const exteriorSSRailingImages = Object.entries(imageModules)
  .sort(([a], [b]) => {
    const aExtra = a.includes('-extra-');
    const bExtra = b.includes('-extra-');
    if (aExtra !== bExtra) return aExtra ? -1 : 1;
    return a.localeCompare(b, undefined, { numeric: true });
  })
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Exterior SS Railing ${num} by Bharat Steel Furniture`,
      label: `Exterior SS Railing ${num}`,
    };
  });

export default function ExteriorSSRailing() {
  return (
    <CategoryGalleryPage
      title="EXTERIOR SS RAILING"
      breadcrumbLabel="Exterior SS Railing"
      images={exteriorSSRailingImages}
    />
  );
}
