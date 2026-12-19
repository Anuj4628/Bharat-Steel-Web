import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/expansion joints/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const expansionJointImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Expansion Joint ${num} by Bharat Steel Furniture`,
      label: `Expansion Joint ${num}`,
    };
  });

export default function ExpansionJoint() {
  return (
    <CategoryGalleryPage
      title="EXPANSION JOINT"
      breadcrumbLabel="Expansion Joint"
      images={expansionJointImages}
    />
  );
}
