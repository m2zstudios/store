import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/products/ProductCard';
import { Seo } from '../components/common/Seo';
import { useFetch } from '../hooks/useFetch';

export const CategoryPage = () => {
  const { slug } = useParams();
  const [sort, setSort] = useState('newest');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page, setPage] = useState(1);

  const query = useMemo(() => {
    const params = new URLSearchParams({ page: String(page), sort, minPrice, maxPrice });
    if (slug !== 'all') params.append('category', slug);
    return `/products?${params.toString()}`;
  }, [slug, sort, minPrice, maxPrice, page]);

  const { data, loading } = useFetch(query);
  const items = data?.items || [];

  return (
    <section>
      <Seo title={`Shop ${slug}`} description="Browse products by category" />
      <div className="breadcrumbs"><Link to="/">Home</Link> / <span>{slug}</span></div>
      <div className="filters">
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
        <input placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
        <input placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
      </div>
      {loading ? <p>Loading...</p> : <div className="product-grid">{items.map((p) => <ProductCard key={p._id} product={p} />)}</div>}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
        <span>Page {page}</span>
        <button disabled={page >= (data?.pagination?.pages || 1)} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </section>
  );
};
