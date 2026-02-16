import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

export const Layout = ({ children }) => {
  const { totals } = useCart();
  const { user, logout } = useAuth();

  return (
    <div>
      <header className="header">
        <Link to="/" className="logo">NovaStore</Link>
        <nav>
          <NavLink to="/category/all">Shop</NavLink>
          <NavLink to="/cart">Cart ({totals.count})</NavLink>
          {user ? (
            <>
              <NavLink to="/dashboard">Dashboard</NavLink>
              {user.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
              <button className="link-btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
        </nav>
      </header>
      <main>{children}</main>
      <footer className="footer">© {new Date().getFullYear()} NovaStore • Privacy • Terms • Support</footer>
    </div>
  );
};
