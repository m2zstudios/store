import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, totals, clearCart } = useCart();
  const { showToast } = useToast();
  const [couponCode, setCouponCode] = useState('');
  const [shippingAddress, setShippingAddress] = useState({ fullName: '', phone: '', addressLine: '', city: '', postalCode: '', country: '' });

  const placeOrder = async (e) => {
    e.preventDefault();
    try {
      await api.post('/orders', {
        items: items.map((i) => ({ product: i._id, title: i.title, image: i.image, quantity: i.quantity, unitPrice: i.price })),
        shippingAddress,
        couponCode
      });
      clearCart();
      showToast('Payment successful (mock)', 'success');
      navigate('/dashboard');
    } catch {
      showToast('Please login before checkout', 'error');
      navigate('/login');
    }
  };

  return (
    <form className="checkout" onSubmit={placeOrder}>
      <h1>Checkout</h1>
      {Object.keys(shippingAddress).map((field) => (
        <input key={field} placeholder={field} required value={shippingAddress[field]} onChange={(e) => setShippingAddress({ ...shippingAddress, [field]: e.target.value })} />
      ))}
      <input placeholder="Coupon code" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} />
      <p>Order Total: ${totals.subtotal.toFixed(2)}</p>
      <button className="btn">Pay now</button>
    </form>
  );
};
