import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { ProductCard } from '../components/products/ProductCard';
import { useFetch } from '../hooks/useFetch';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { api } from '../api/client';

export const ProductPage = () => {
  const { slug } = useParams();
  const { data, loading } = useFetch(`/products/${slug}`);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [tab, setTab] = useState('description');
  const [review, setReview] = useState({ rating: 5, comment: '' });

  if (loading || !data) return <p>Loading...</p>;
  const { product, reviews, related } = data;

  const submitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/products/${product._id}/reviews`, review);
      showToast('Review submitted', 'success');
      setReview({ rating: 5, comment: '' });
    } catch {
      showToast('Please login to review', 'error');
    }
  };

  const discountedPrice = product.price * (1 - (product.discountPercent || 0) / 100);

  return (
    <section>
      <Seo title={product.title} description={product.description} />
      <div className="product-detail">
        <div className="gallery">{product.images?.map((img) => <img key={img} src={img} alt={product.title} />)}</div>
        <div>
          <h1>{product.title}</h1>
          <p className="rating">⭐ {product.ratingAverage?.toFixed(1)} ({product.ratingCount} reviews)</p>
          <p><strong>${discountedPrice.toFixed(2)}</strong></p>
          <button className="btn" onClick={() => { addToCart(product); showToast('Added to cart', 'success'); }}>Add to cart</button>
          <div className="tabs">
            <button onClick={() => setTab('description')}>Description</button>
            <button onClick={() => setTab('specs')}>Specifications</button>
          </div>
          {tab === 'description' ? <p>{product.description}</p> : (
            <ul>{Object.entries(product.specifications || {}).map(([k, v]) => <li key={k}><strong>{k}</strong>: {v}</li>)}</ul>
          )}
        </div>
      </div>

      <h2>Related Products</h2>
      <div className="product-grid">{related.map((p) => <ProductCard key={p._id} product={p} />)}</div>

      <h2>Reviews</h2>
      <form onSubmit={submitReview} className="review-form">
        <select value={review.rating} onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}>
          {[1, 2, 3, 4, 5].map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <textarea value={review.comment} onChange={(e) => setReview({ ...review, comment: e.target.value })} required />
        <button className="btn">Post review</button>
      </form>
      {reviews.map((r) => <p key={r._id}><strong>{r.user.name}:</strong> {r.comment}</p>)}
    </section>
  );
};
