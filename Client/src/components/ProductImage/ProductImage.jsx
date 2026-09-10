import { useEffect, useState } from "react";
import placeholder from "../../assets/images/placeholder/product-placeholder.webp";

const ProductImage = ({ src, alt, className }) => {
  const [image, setImage] = useState(src || placeholder);

  /* Without this the <img> keeps the first product's photo when the
     grid re-renders with a different product in the same slot. */
  useEffect(() => {
    setImage(src || placeholder);
  }, [src]);

  return (
    <img
      src={image}
      alt={alt}
      className={className}
      onError={() => setImage(placeholder)}
      loading="lazy"
    />
  );
};

export default ProductImage;
