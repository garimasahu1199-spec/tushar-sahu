
import React from "react";
import "../styles/Products.css";

const products = [
  {
    name: "Milk",
    category: "Fresh Dairy",
    image:
      "https://cdn.grofers.com/da/cms-assets/cms/product/0e130741-6793-4ca6-b433-1e7475a3765e.jpg?ts=1737371735",
    description:
      "Amul Gold full cream milk for everyday consumption, tea, coffee and dairy preparations.",
  },
  {
    name: "Butter",
    category: "Dairy Spread",
    image:
      "https://www.jiomart.com/images/product/original/494751962/amul-pasteurized-butter-tub-50-g-product-images-o494751962-p613386035-2-202601221532.jpg?im=Resize%3D%28420%2C420%29",
    description:
      "Amul pasteurised butter, commonly used as a spread and in cooking and baking.",
  },
  {
    name: "Cheese",
    category: "Dairy Product",
    image:
      "https://image.cdn.shpy.in/493652/SKU-0726_0-1773726814480.jpg?format=webp&width=600",
    description:
      "Amul pure milk cheese slices for sandwiches, snacks and different recipes.",
  },
  {
    name: "Ghee",
    category: "Traditional Dairy",
    image:
      "https://www.mystore.in/s/62ea2c599d1398fa16dbae0a/67af6b64fb10b8cb98c9713c/8901262030366_1.png",
    description:
      "Amul Pure Ghee, a traditional clarified butter product used in Indian cooking.",
  },
  {
    name: "Ice Cream",
    category: "Frozen Dessert",
    image:
      "https://www.bbassets.com/media/uploads/p/l/40170501-2_5-amul-butterscotch-gold-ice-cream.jpg",
    description:
      "Amul frozen dairy desserts available in different flavours and formats.",
  },
  {
    name: "Paneer",
    category: "Fresh Dairy",
    image:
      "https://dudhdharadairy.in/assets/image/product/amul_paneer.jpg",
    description:
      "Amul Malai Paneer, a fresh dairy product commonly used in Indian dishes.",
  },
  {
    name: "Curd",
    category: "Fermented Dairy",
    image:
      "https://cdn.grofers.com/app/assets/products/sliding_images/jpeg/e7a141b2-7a4d-4123-b796-1e40df24ccdc.jpg",
    description:
      "Amul Curd, a fermented milk product enjoyed with meals and snacks.",
  },
  {
    name: "Buttermilk",
    category: "Dairy Beverage",
    image:
      "https://www.starquik.com/cdn/shop/files/SQ101632_FOP_45920054-05a4-436c-b286-a3e0848a1579.jpg?v=1776847250",
    description:
      "Amul Masti Spiced Buttermilk, a refreshing dairy-based beverage.",
  },
];

function Products() {
  return (
    <div className="research-page products-page">
      <div className="research-heading">
        <span>AMUL PRODUCT PORTFOLIO</span>
        <h1>Amul Products</h1>
        <p>
          Explore popular Amul dairy product categories included in this
          consumer buying behaviour and brand loyalty study.
        </p>
      </div>

      <div className="products-intro">
        <div>
          <span className="products-intro-label">PRODUCT COLLECTION</span>
          <h2>Discover the Amul Range</h2>
          <p>
            A selection of dairy products representing different consumer
            preferences and purchasing choices.
          </p>
        </div>

        <div className="products-count">
          <strong>{products.length}</strong>
          <span>Product Categories</span>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product, index) => (
          <article className="product-card" key={product.name}>
            <div className="product-image-wrap">
              <span className="product-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <img
                src={product.image}
                alt={`Amul ${product.name} product packaging`}
                className="product-image"
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                  event.currentTarget.parentElement.classList.add(
                    "image-unavailable"
                  );
                }}
              />

              <span className="image-fallback-text">
                Image unavailable
              </span>
            </div>

            <div className="product-card-content">
              <span className="product-category">
                {product.category}
              </span>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <div className="product-card-footer">
                <span>AMUL</span>
                <span className="product-arrow">↗</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="products-research-panel">
        <div className="research-panel-icon">▤</div>

        <div>
          <span>RESEARCH CONNECTION</span>
          <h3>Product Preference in This Study</h3>
          <p>
            Respondents can select their preferred Amul product in the
            Consumer Survey section. The collected preferences are used
            in the Analysis section to understand product choices.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Products;
