import "./Product.css";

const products = [
  {
    img: "/assets/pineapple.jpeg",
    name: "Pineapple Fusion",
    benefits: ["Boosts digestion", "Rich in antioxidants", "Refreshing energy"],
  },
  {
    img: "/assets/basil.jpeg",
    name: "Sacred Basil",
    benefits: ["Reduces stress", "Improves immunity", "Natural detox"],
  },
  {
    img: "/assets/rose.jpeg",
    name: "Rose Pomegranate Bloom",
    benefits: ["Glowing skin", "Heart friendly", "Hydration boost"],
  },
  {
    img: "/assets/vetiver.jpeg",
    name: "Classic Vetiver",
    benefits: ["Cooling effect", "Calms body", "Natural refreshment"],
  },
  {
    img: "/assets/grape.jpeg",
    name: "Gourmet Grape",
    benefits: ["Improves blood flow", "Rich flavor", "Energy boost"],
  },
  {
    img: "/assets/ginger.jpeg",
    name: "Zesty Ginger Lemon",
    benefits: ["Boosts metabolism", "Aids digestion", "Immune support"],
  },
];

function Products() {
  return (
    <section id="products" className="products">
      <h1>PRODUCTS</h1>

      <div className="product-grid">
        {products.map((item, index) => (
          <div key={index} className="product-card">
            <div className="image-box">
              <img src={item.img} alt={item.name} />

              {/* HOVER CONTENT */}
              <div className="overlay">
                {item.benefits.map((b, i) => (
                  <p key={i}>{b}</p>
                ))}
              </div>
            </div>

            <h2>{item.name}</h2>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
