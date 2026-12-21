// صورة المنتج (أو أيقونة إذا ما في صورة)
interface ProductGalleryProps {
  name: string;
  imageUrl: string | null;
}

export default function ProductGallery({ name, imageUrl }: ProductGalleryProps) {
  return (
    <div className="product-gallery">
      {imageUrl ? (
        <img src={imageUrl} alt={name} className="main-image" />
      ) : (
        <div className="no-image">
          <i className="fas fa-image"></i>
        </div>
      )}
    </div>
  );
}
