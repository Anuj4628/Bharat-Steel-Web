import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/SS DUSTBIN/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssDustbinImages = Object.entries(imageModules)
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
      alt: `SS Dustbin ${num} by Bharat Steel Furniture`,
      label: `SS Dustbin ${num}`,
    };
  });

export default function SSDustbin() {
  return (
    <CategoryGalleryPage
      title="SS DUSTBIN"
      breadcrumbLabel="SS Dustbin"
      images={ssDustbinImages}
    />
  );
}
