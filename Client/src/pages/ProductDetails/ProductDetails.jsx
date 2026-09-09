import "./ProductDetails.css";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProduct } from "../../services/productService";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchProduct = async () => {
    try {
      const data = await getProduct(id);
      setProduct(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  fetchProduct();
}, [id]);
  
  if (loading) {
  return (
    <section className="product-details">
      <div className="container">
        <h2>Loading...</h2>
      </div>
    </section>
  );
}

  if (!product) {
    return (
      <section className="product-not-found">
        <h1>Product Not Found</h1>
        <p>The product you are looking for doesn't exist.</p>
      </section>
    );
  }

  return (
    <section className="product-details">
      <div className="container">

        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ← Back to Recommendations
        </button>

        {/* HERO */}

        <div className="product-hero">

          <div className="product-image-card">

            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            ) : (
              <div className="image-placeholder">
                📦
              </div>
            )}

          </div>

          <div className="product-info">

            <p className="brand">
              {product.brand}
            </p>

            <h1>{product.name}</h1>

            <div className="rating-row">

              <span className="stars">
                ⭐⭐⭐⭐⭐
              </span>

              <span>
                {product.rating} ({product.ratingCount.toLocaleString()} Reviews)
              </span>

            </div>

            <div className="hero-badges">

              <span className="category-pill">
                {product.category}
              </span>

              {product.sensitivitySafe && (
                <span className="safe-pill">
                  Sensitive Skin Friendly
                </span>
              )}

            </div>

            <a
              href={product.officialWebsite}
              target="_blank"
              rel="noreferrer"
              className="official-btn"
            >
              Visit Official Website →
            </a>

          </div>

        </div>

        {/* DESCRIPTION */}

        <div className="info-card">

          <h2>📝 Description</h2>

          <p>
            {product.description}
          </p>

        </div>

        {/* GRID */}

        <div className="details-grid">

          {/* Ingredients */}

          <div className="info-card">

            <h2>🧪 Key Ingredients</h2>

            <p className="section-intro">
              These ingredients are responsible for the product's effectiveness
              and help target your skin concerns.
            </p>

            <div className="badge-container">

              {product.ingredients?.map((ingredient) => (

                <span
                  key={ingredient.id}
                  className="badge"
                >
                  {ingredient.name}
                </span>

              ))}

            </div>

          </div>

          {/* Skin Types */}

          <div className="info-card">

            <h2>✅ Suitable Skin Types</h2>

            <p className="section-intro">
              Recommended for the following skin types based on the formulation.
            </p>

            <div className="badge-container">

              {product.skinTypes?.map((type) => (

                <span
                  key={type.id}
                  className="badge"
                >
                  {type.name}
                </span>

              ))}

            </div>

          </div>

          {/* Treats */}

          <div className="info-card">

            <h2>🎯 Treats</h2>

            <p className="section-intro">
              Helps improve the following skin concerns.
            </p>

            <div className="badge-container">

              {product.concerns?.map((concern) => (

                <span
                  key={concern.id}
                  className="badge"
                >
                  {concern.name}
                </span>

              ))}

            </div>

          </div>



          {/* HOW TO USE */}

        <div className="info-card">

          <h2>📖 How To Use</h2>

          <p className="section-intro">
            Follow these steps to achieve the best results.
          </p>

          <p>
            {product.howToUse}
          </p>

        </div>
          
        </div>

        {/* Why Recommended */}

          <div className="info-card recommend-card">

            <h2>✨ Why We Recommend It</h2>

            <p className="section-intro">
              Based on your quiz responses, this product is recommended because:
            </p>

            <ul className="recommend-list">

              {product.whyRecommended?.map((reason,index) => (

                <li key={index}>
                  ✔ {reason}
                </li>

              ))}

            </ul>

          </div>

        

      </div>
    </section>
  );
}

export default ProductDetails;



















































































































































// import "./ProductDetails.css";
// import { useNavigate, useParams } from "react-router-dom";
// import products from "../../data/products";

// function ProductDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const product = products.find((item) => item.id === Number(id));

//   if (!product) {
//     return (
//       <div className="product-not-found">
//         <h1>Product Not Found</h1>
//         <p>The product you are looking for does not exist.</p>
//       </div>
//     );
//   }

//   return (
//     <section className="product-details">
//       <div className="container">
        
//         <button
//           className="back-btn"
//           onClick={() => navigate(-1)}
//         >
//           ← Back to Recommendations
//         </button>
//         <div className="product-top">

//           <div className="product-image-section">
//             <img src={product.image} alt={product.name} />
//           </div>

//           <div className="product-basic-info">

//             <p className="brand">{product.brand}</p>

//             <span className="category-badge">
//                {product.category}
//             </span>

//             <h1>{product.name}</h1>

//             <div className="rating-section">
//             ⭐ {product.rating} ({product.ratingCount.toLocaleString()} Reviews)
//             </div>

//             <a
//                 href={product.officialWebsite}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="official-btn"
//             >
//                  Visit Official Website →
//             </a>

//           </div>

//         </div>

//         <div className="info-card">

//           <h2>Description</h2>

//           <p>{product.description}</p>

//         </div>

//         <div className="info-card">

//   <h2>✅ Suitable Skin Types</h2>

//   <p className="section-intro">
//     Recommended for the following skin types based on the product formulation and ingredients.
//   </p>

//   <div className="badge-container">
//     {product.skinTypes.map((item) => (
//       <span key={item} className="badge">
//         {item}
//       </span>
//     ))}
//   </div>

// </div>

//         <div className="info-card">

//           <h2>Key Ingredients</h2>

//           <p className="section-intro">
//             These ingredients work together to target your selected skin concerns while maintaining healthy skin.
//           </p>

//           <div className="badge-container">
//              {product.ingredients.map((item) => (
//                <span key={item} className="badge">
//                 {item}
//                </span>
//               ))}
//           </div>
//         </div>


//         <div className="info-card">

//            <h2>Treats</h2>

//            <p className="section-intro">
//              This product is formulated to help improve the following skin concerns.
//            </p>

//            <div className="badge-container">
//               {product.concerns.map((item) => (
//                 <span key={item} className="badge">
//                   {item}
//                 </span>
//               ))}
//            </div>

//         </div>
        

//         <div className="info-card">

//           <h2>How To Use</h2>

//           <p className="section-intro">
//     Follow these steps for the best results.
//   </p>

//           <p>{product.howToUse}</p>

//         </div>

        

//         <div className="info-card recommend-card">

//           <h2>Why We Recommend It</h2>

//           <p className="section-intro">
//     Based on your quiz responses, this product matches your skin profile for the following reasons.
//   </p>

//           <ul>
//              {product.whyRecommended.map((reason) => (
//              <li key={reason}>{reason}</li>
//              ))}
//           </ul>
//         </div>

//       </div>
//     </section>
//   );
// }

// export default ProductDetails;