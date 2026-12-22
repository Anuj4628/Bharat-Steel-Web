import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/SS SAFTEY DOOR AND FRAME/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const ssSafetyDoorImages = Object.entries(imageModules)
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
      alt: `SS Safety Door & Frame ${num} by Bharat Steel Furniture`,
      label: `SS Safety Door & Frame ${num}`,
    };
  });

export default function SSSafetyDoorAndFrames() {
  return (
    <CategoryGalleryPage
      title="SS SAFETY DOOR AND FRAMES"
      breadcrumbLabel="SS Safety Door And Frames"
      images={ssSafetyDoorImages}
    />
  );
}
