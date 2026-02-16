import { Link } from 'react-router-dom';

export const ProductCard = ({ product }) => {
  const discountedPrice = product.price * (1 - (product.discountPercent || 0) / 100);

  return (
    <article className="product-card">
      <img src={product.images?.[0] || 'https://via.placeholder.com/420'} alt={product.title} />
      <h3>{product.title}</h3>
      <p>
        <strong>${discountedPrice.toFixed(2)}</strong>
        {!!product.discountPercent && <span className="strike">${product.price.toFixed(2)}</span>}
      </p>
      <Link to={`/product/${product.slug}`} className="btn">View Product</Link>
    </article>
  );
};
