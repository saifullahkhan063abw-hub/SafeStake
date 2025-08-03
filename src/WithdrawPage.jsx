import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from './utils/supabaseClient';

export default function WithdrawPage() {
  const [amount, setAmount] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Check if amount is valid
      if (parseFloat(amount) <= 0) {
        throw new Error('Please enter a valid amount');
      }

      // Get current user's email
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        navigate('/login');
        throw new Error('Please login first');
      }

      // Get user's financial data
      const { data: financialData, error: fetchError } = await supabase
        .from('user_financials')
        .select('*')
        .eq('email', user.email)
        .maybeSingle();

      if (fetchError) {
        console.error('Fetch error:', fetchError);
        throw new Error('Error fetching account data');
      }

      if (!financialData) {
        throw new Error('No financial data found for this user');
      }

      // Check if user has enough balance
      if (parseFloat(amount) > financialData.invested_amount) {
        throw new Error('Insufficient balance');
      }

      // Save withdrawal request
      const { error: withdrawError } = await supabase
        .from('withdrawal_requests')
        .insert([{
          email: user.email,
          amount: parseFloat(amount),
          wallet_address: walletAddress,
          status: 'pending',
          created_at: new Date().toISOString()
        }]);

      if (withdrawError) {
        throw new Error('Failed to submit withdrawal request');
      }

      setShowSuccess(true);
      
    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Error processing withdrawal. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-[#0a0f1f] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] text-white font-sans flex flex-col items-center justify-center p-4 sm:p-8">
        <div className="relative bg-slate-900/70 backdrop-blur-xl rounded-3xl shadow-[0_0_40px_rgba(120,119,198,0.1)] border border-slate-800/50 p-8 w-full max-w-md text-center">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center backdrop-blur-xl border border-green-500/20">
              <span className="text-4xl">✨</span>
            </div>
          </div>
          <h2 className="text-3xl font-bold mt-6 mb-4 bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text">Withdrawal Requested!</h2>
          <div className="bg-slate-800/50 rounded-2xl p-6 mb-6 backdrop-blur-sm border border-slate-700/30">
            <p className="text-lg mb-4">
              Your withdrawal request of <span className="font-bold text-green-400">{amount} USDT</span> has been submitted.
            </p>
            <p className="text-sm text-slate-400">Estimated processing time: 24 hours</p>
          </div>
          <div className="mb-8 text-slate-300 bg-slate-800/30 rounded-xl p-4">
            <p className="text-sm mb-2">Wallet Address</p>
            <p className="font-mono text-xs break-all px-4 py-2 bg-slate-900/50 rounded-lg border border-slate-700/30">
              {walletAddress}
            </p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 px-6 py-4 rounded-xl font-bold text-white transform transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] active:scale-[0.98]"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1f] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] text-white font-sans flex flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-green-400 to-emerald-400 text-transparent bg-clip-text flex items-center gap-3">
          <span className="bg-green-500/10 rounded-xl p-2">💸</span>
          Withdraw USDT
        </h1>
        <p className="text-slate-400 mb-8">Secure and fast withdrawals to your wallet</p>
        
        <div className="bg-slate-900/70 backdrop-blur-xl rounded-3xl shadow-[0_0_40px_rgba(120,119,198,0.1)] border border-slate-800/50 p-6 sm:p-8 mb-8">
          <div className="bg-slate-800/50 rounded-2xl p-4 mb-8 backdrop-blur-sm border border-slate-700/30">
            <h3 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
              <span className="text-xs bg-green-500/10 rounded-lg px-2 py-1">📌</span>
              Important Notes
            </h3>
            <ul className="text-sm text-slate-300 space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                Minimum withdrawal: <span className="text-green-400 font-medium">2 USDT</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                Processing time: Up to 24 hours
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                Verify wallet address carefully
              </li>
            </ul>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">Amount (USDT)</label>
              <div className="relative">
                <input
                  type="number"
                  min="2"
                  step="any"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="Enter amount (min. 2.00 USDT)"
                  className="w-full p-4 rounded-xl bg-slate-800/50 placeholder-slate-500 text-white border border-slate-700/30 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all duration-200 outline-none backdrop-blur-sm"
                  required
                  disabled={loading}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-500">USDT</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 text-slate-300">USDT Wallet Address (TRC20)</label>
              <input
                type="text"
                value={walletAddress}
                onChange={e => setWalletAddress(e.target.value)}
                placeholder="Enter your TRC20 wallet address"
                className="w-full p-4 rounded-xl bg-slate-800/50 placeholder-slate-500 text-white border border-slate-700/30 focus:border-green-500/50 focus:ring-1 focus:ring-green-500/30 transition-all duration-200 outline-none backdrop-blur-sm font-mono text-sm"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 p-4 rounded-xl font-bold text-white disabled:opacity-50 transform transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(34,197,94,0.2)] active:scale-[0.98] mt-8"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Processing...
                </span>
              ) : (
                'Submit Withdrawal'
              )}
            </button>
          </form>
          
          <button
            onClick={() => navigate('/dashboard')}
            className="mt-6 text-slate-400 hover:text-slate-300 text-sm text-center w-full flex items-center justify-center gap-2 group"
          >
            <span className="transform transition-transform group-hover:-translate-x-1">←</span>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}