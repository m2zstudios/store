import { useEffect, useState } from 'react';
import { api } from '../api/client';

export const AdminPage = () => {
  const [analytics, setAnalytics] = useState({ totalSales: 0, totalOrders: 0 });
  const [form, setForm] = useState({ title: '', slug: '', description: '', price: 0, category: '' });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/orders/analytics/summary').then(({ data }) => setAnalytics(data));
    api.get('/categories').then(({ data }) => setCategories(data));
  }, []);

  const createProduct = async (e) => {
    e.preventDefault();
    await api.post('/products', { ...form, images: ['https://via.placeholder.com/400'] });
    setForm({ title: '', slug: '', description: '', price: 0, category: '' });
  };

  return (
    <section>
      <h1>Admin Dashboard</h1>
      <p>Total Sales: ${analytics.totalSales.toFixed(2)} | Orders: {analytics.totalOrders}</p>
      <form onSubmit={createProduct} className="auth">
        <h2>Create Product</h2>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" required />
        <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="Slug" required />
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" required />
        <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} placeholder="Price" required />
        <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
          <option value="">Select category</option>
          {categories.map((cat) => <option key={cat._id} value={cat._id}>{cat.name}</option>)}
        </select>
        <button className="btn">Create</button>
      </form>
    </section>
  );
};
