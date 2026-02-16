import { Link } from 'react-router-dom';
import { ProductCard } from '../products/ProductCard';

export const Hero = () => (
  <section className="hero">
    <div>
      <p className="badge">Limited Offer</p>
      <h1>Upgrade your lifestyle with premium essentials</h1>
      <p>Discover curated, high-converting products designed for modern shoppers.</p>
      <Link to="/category/all" className="btn">Shop Now</Link>
    </div>
  </section>
);

export const CategoryGrid = ({ categories }) => (
  <section>
    <h2>Shop by Category</h2>
    <div className="category-grid">
      {categories.map((category) => (
        <Link key={category._id} className="category-card" to={`/category/${category.slug}`}>
          <img src={category.image || 'https://via.placeholder.com/320'} alt={category.name} />
          <h3>{category.name}</h3>
        </Link>
      ))}
    </div>
  </section>
);

export const ProductSection = ({ title, products }) => (
  <section>
    <h2>{title}</h2>
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  </section>
);

export const Newsletter = () => (
  <section className="newsletter">
    <h2>Get weekly deals</h2>
    <form onSubmit={(e) => e.preventDefault()}>
      <input placeholder="Email address" />
      <button className="btn">Subscribe</button>
    </form>
  </section>
);
