import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const CartPage = () => {
  const { items, totals, updateQty, removeItem } = useCart();

  return (
    <section>
      <h1>Your Cart</h1>
      {items.map((item) => (
        <div key={item._id} className="cart-row">
          <p>{item.title}</p>
          <input type="number" min="1" value={item.quantity} onChange={(e) => updateQty(item._id, Number(e.target.value))} />
          <p>${(item.price * item.quantity).toFixed(2)}</p>
          <button onClick={() => removeItem(item._id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ${totals.subtotal.toFixed(2)}</h3>
      <Link to="/checkout" className="btn">Proceed to checkout</Link>
    </section>
  );
};
