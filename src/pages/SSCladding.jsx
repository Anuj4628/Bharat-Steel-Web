import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/SS CLADDING/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssCladdingImages = Object.entries(imageModules)
  .sort(([a], [b]) => {
    const aExtra = a.includes('ss-cladding-extra-');
    const bExtra = b.includes('ss-cladding-extra-');
    if (aExtra !== bExtra) return aExtra ? -1 : 1;
    return a.localeCompare(b);
  })
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `SS Cladding ${num} by Bharat Steel Furniture`,
      label: `SS Cladding ${num}`,
    };
  });

export default function SSCladding() {
  return (
    <CategoryGalleryPage
      title="SS CLADDING"
      breadcrumbLabel="SS Cladding"
      images={ssCladdingImages}
    />
  );
}
