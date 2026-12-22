import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Railing turnkey project/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const railingTurnkeyImages = Object.entries(imageModules)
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
      alt: `Railing Turnkey Project ${num} by Bharat Steel Furniture`,
      label: `Railing Turnkey Project ${num}`,
    };
  });

export default function RailingTurnkeyProject() {
  return (
    <CategoryGalleryPage
      title="RAILING TURNKEY PROJECT"
      breadcrumbLabel="Railing Turnkey Project"
      images={railingTurnkeyImages}
    />
  );
}
