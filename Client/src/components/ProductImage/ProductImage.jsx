import { useState } from "react";
import placeholder from "../../assets/images/placeholder/product-placeholder.webp";

const ProductImage = ({ src, alt, className }) => {
  const [image, setImage] = useState(src);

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