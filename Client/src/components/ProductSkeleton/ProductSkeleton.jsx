import "./ProductSkeleton.css";

function ProductSkeleton() {
  return (
    <div className="product-skeleton">
      <div className="skeleton-img"></div>

      <div className="skeleton-text skeleton-title"></div>

      <div className="skeleton-text skeleton-brand"></div>

      <div className="skeleton-btn"></div>
    </div>
  );
}

export default ProductSkeleton;