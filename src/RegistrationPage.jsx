import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from './utils/supabaseClient.js';

export default function RegistrationPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    referral: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showFinalLoading, setShowFinalLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match.");
    }

    setLoading(true);
    // 1. Sign up the user
    const { error: signUpError } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: {
          name: form.name,
          referral_code: form.referral
        }
      }
    });
    if (signUpError) {
      setError(signUpError.message);
      setLoading(false);
      return;
    }

    // 2. Immediately log in the user
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password
    });
    if (loginError) {
      setError(loginError.message);
      setLoading(false);
      return;
    }

    // 3. Create initial financials row
    await supabase.from('user_financials').insert([{
      email: form.email,
      name: form.name,
      invested_amount: 0,
      total_profit: 0,
      daily_profit: 0,
      referral_commission: 0,
      num_referrals: 0
    }]);

    setLoading(false);
    setShowFinalLoading(true);
    // Wait 2 seconds for session to be set and show engaging loading
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1f] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">
            <span className="bg-gradient-to-r from-yellow-400 to-amber-500 text-transparent bg-clip-text">Safe</span>
            <span className="bg-gradient-to-r from-amber-500 to-yellow-400 text-transparent bg-clip-text">Stake</span>
          </h1>
          <button
            onClick={() => navigate('/login')}
            className="text-slate-400 hover:text-slate-300 transition-colors text-sm flex items-center gap-2"
          >
            Already have an account? <span className="text-green-400">Login →</span>
          </button>
        </div>

        {showFinalLoading ? (
          <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto">
            <div className="relative bg-slate-900/70 backdrop-blur-xl rounded-3xl shadow-[0_0_40px_rgba(120,119,198,0.1)] border border-slate-800/50 p-12 w-full">
              <div className="absolute -top-20 left-1/2 -translate-x-1/2">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center backdrop-blur-xl border border-green-500/20">
                  <span className="text-4xl">✨</span>
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="flex justify-center mb-6">
                  <svg className="animate-spin h-12 w-12 text-green-400" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">
                  Setting up your dashboard...
                </h2>
                <p className="text-slate-400">Please wait while we prepare your account for success 🚀</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
            {/* Left side - Form */}
            <div className="w-full lg:w-1/2 max-w-md mx-auto">
              <div className="mb-8">
                <span className="inline-block mb-4 px-4 py-2 rounded-full text-sm font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                  🚀 Get Started
                </span>
                <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
                  Create Your Account
                </h2>
                <p className="text-slate-400">Join thousands of successful investors in our AI-powered trading platform.</p>
              </div>

              <form
                onSubmit={handleRegister}
                className="relative bg-slate-900/70 backdrop-blur-xl rounded-3xl shadow-[0_0_40px_rgba(120,119,198,0.1)] border border-slate-800/50 p-8"
                aria-label="Registration Form"
              >
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-slate-300">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                      className="w-full p-4 rounded-xl bg-slate-800/50 placeholder-slate-500 text-white border border-slate-700/30 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all duration-200 outline-none backdrop-blur-sm"
                      aria-label="Full Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-slate-300">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                      className="w-full p-4 rounded-xl bg-slate-800/50 placeholder-slate-500 text-white border border-slate-700/30 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all duration-200 outline-none backdrop-blur-sm"
                      aria-label="Email"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-slate-300">Password</label>
                    <input
                      type="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Choose a strong password"
                      required
                      className="w-full p-4 rounded-xl bg-slate-800/50 placeholder-slate-500 text-white border border-slate-700/30 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all duration-200 outline-none backdrop-blur-sm"
                      aria-label="Password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-slate-300">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Confirm your password"
                      required
                      className="w-full p-4 rounded-xl bg-slate-800/50 placeholder-slate-500 text-white border border-slate-700/30 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all duration-200 outline-none backdrop-blur-sm"
                      aria-label="Confirm Password"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-slate-300">Referral Code (Optional)</label>
                    <input
                      type="text"
                      name="referral"
                      value={form.referral}
                      onChange={handleChange}
                      placeholder="Enter referral code if you have one"
                      className="w-full p-4 rounded-xl bg-slate-800/50 placeholder-slate-500 text-white border border-slate-700/30 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all duration-200 outline-none backdrop-blur-sm"
                      aria-label="Referral Code"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                      <p className="text-red-400 text-sm flex items-center gap-2">
                        <span>⚠️</span> {error}
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 p-4 rounded-xl font-bold text-white disabled:opacity-50 transform transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] active:scale-[0.98]"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Creating Account...
                      </span>
                    ) : (
                      '🚀 Create Account'
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Right side - Benefits */}
            <div className="w-full lg:w-1/2 max-w-md mx-auto">
              <div className="relative bg-slate-900/70 backdrop-blur-xl rounded-3xl shadow-[0_0_40px_rgba(120,119,198,0.1)] border border-slate-800/50 p-8">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <span className="text-2xl">🤖</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">AI-Powered Trading</h3>
                      <p className="text-slate-400">Advanced algorithms working 24/7 for your profit</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <span className="text-2xl">💰</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Daily Profits</h3>
                      <p className="text-slate-400">Earn up to 1.7% daily on your investment</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Referral Program</h3>
                      <p className="text-slate-400">Earn 15% commission on referral investments</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center">
                      <span className="text-2xl">🛡️</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">Secure Platform</h3>
                      <p className="text-slate-400">Your investment is our top priority</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
