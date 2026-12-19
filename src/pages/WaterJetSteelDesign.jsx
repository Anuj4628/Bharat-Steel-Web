import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Water Jet Steel Design/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const waterJetImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Water Jet Steel Design ${num} by Bharat Steel Furniture`,
      label: `Water Jet Steel Design ${num}`,
    };
  });

export default function WaterJetSteelDesign() {
  return (
    <CategoryGalleryPage
      title="WATER JET STEEL DESIGN"
      breadcrumbLabel="Water Jet Steel Design"
      images={waterJetImages}
    />
  );
}
