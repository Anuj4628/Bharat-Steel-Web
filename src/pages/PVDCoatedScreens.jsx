import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/PVD Coated Screens & Partitions/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const pvdScreensImages = Object.entries(imageModules)
  .sort(([a], [b]) => {
    const aExtra = a.includes('-extra-');
    const bExtra = b.includes('-extra-');
    if (aExtra !== bExtra) return aExtra ? -1 : 1;
    return a.localeCompare(b);
  })
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `PVD Coated Screen & Partition ${num} by Bharat Steel Furniture`,
      label: `PVD Coated Screen ${num}`,
    };
  });

export default function PVDCoatedScreens() {
  return (
    <CategoryGalleryPage
      title="PVD COATED SCREENS & PARTITIONS"
      breadcrumbLabel="PVD Coated Screens & Partitions"
      images={pvdScreensImages}
    />
  );
}
