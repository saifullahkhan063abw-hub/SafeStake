import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from './utils/supabaseClient.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password
    });
    if (error) {
      setError(error.message);
    } else {
      navigate('/dashboard');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6 flex items-center justify-center">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-slate-800 p-8 rounded-2xl shadow-xl"
        aria-label="Login Form"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-yellow-400">🔑 Login to SafeStake</h2>
        <div className="space-y-4">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="w-full p-3 rounded-lg bg-slate-700 placeholder-slate-400"
            aria-label="Email"
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
            className="w-full p-3 rounded-lg bg-slate-700 placeholder-slate-400"
            aria-label="Password"
          />
        </div>
        {error && <p className="text-red-500 mt-4">⚠️ {error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-6 bg-yellow-400 hover:bg-yellow-300 w-full py-3 rounded-xl font-bold text-black"
        >
          {loading ? 'Logging in...' : '🚀 Login'}
        </button>
        <p className="text-sm text-center text-slate-400 mt-4">
          New to SafeStake?{' '}
          <span onClick={() => navigate('/register')} className="underline cursor-pointer text-white">
            Register
          </span>
        </p>
      </form>
    </div>
  );
} 