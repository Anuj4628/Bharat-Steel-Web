import CategoryGalleryPage from '../components/CategoryGalleryPage';

const imageModules = import.meta.glob(
  '../assets/All Products/Sliding Window/*.{webp,jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
  }
);

const slidingWindowImages = Object.entries(imageModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, src], index) => {
    const num = String(index + 1).padStart(2, '0');
    return {
      src,
      alt: `Sliding Window ${num} by Bharat Steel Furniture`,
      label: `Sliding Window ${num}`,
    };
  });

export default function SlidingWindow() {
  return (
    <CategoryGalleryPage
      title="SLIDING WINDOW"
      breadcrumbLabel="Sliding Window"
      images={slidingWindowImages}
    />
  );
}
