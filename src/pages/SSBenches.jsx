import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob('../assets/All Products/SS BENCHES/*.{webp,jpg,jpeg,png}', {
  eager: true,
  import: 'default',
});

const ssBenchesImages = Object.entries(imageModules)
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
      alt: `SS Bench ${num} by Bharat Steel Furniture`,
      label: `SS Bench ${num}`,
    };
  });

export default function SSBenches() {
  return (
    <CategoryGalleryPage
      title="SS BENCHES"
      breadcrumbLabel="SS Benches"
      images={ssBenchesImages}
    />
  );
}
