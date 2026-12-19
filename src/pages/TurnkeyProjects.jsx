import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Turnkey project/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const turnkeyImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Turnkey Project ${num} by Bharat Steel Furniture`,
      label: `Turnkey Project ${num}`,
    };
  });

export default function TurnkeyProjects() {
  return (
    <CategoryGalleryPage
      title="TURNKEY PROJECTS"
      breadcrumbLabel="Turnkey Projects"
      images={turnkeyImages}
    />
  );
}
