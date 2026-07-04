// 6. Memoized Product Card + Lazy Loaded Images
// React.memo() prevents re-renders
// Lazy-loaded images
// Smaller image payload

import { Link } from "react-router-dom";
import React from "react";

const ProductCard = React.memo(({ product }) => {
  return (
    <div className="card">
      <img
        loading="lazy"
        src={product.image}
        alt={product.title}
        width="200"
        height="200"
      />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <Link to={`/product/${product.id}`}>View</Link>
    </div>
  );
});
export default ProductCard;
