import { useFetch } from '../hooks/useFetch';

export const DashboardPage = () => {
  const { data, loading } = useFetch('/orders/mine');
  if (loading) return <p>Loading orders...</p>;

  return (
    <section>
      <h1>My Orders</h1>
      {(data || []).map((order) => (
        <article key={order._id} className="order-card">
          <h3>Order #{order._id.slice(-6)}</h3>
          <p>Status: {order.orderStatus}</p>
          <p>Total: ${order.totalAmount.toFixed(2)}</p>
        </article>
      ))}
    </section>
  );
};
