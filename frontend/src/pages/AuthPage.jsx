import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (isLogin) await login({ email: form.email, password: form.password });
    else await register(form);
    navigate('/');
  };

  return (
    <form className="auth" onSubmit={submit}>
      <h1>{isLogin ? 'Login' : 'Register'}</h1>
      {!isLogin && <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />}
      <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <button className="btn">Continue</button>
      <button type="button" onClick={() => setIsLogin((v) => !v)} className="link-btn">
        {isLogin ? 'Create account' : 'Already have account?'}
      </button>
    </form>
  );
};
