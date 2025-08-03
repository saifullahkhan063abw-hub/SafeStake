import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from './utils/supabaseClient';

const USDT_WALLET_ADDRESS = 'TVr9yjkxEBNgftcggFshJqYuMyMdxkPLN4';  // Your Binance USDT TRC20 address

export default function DepositPage() {
  const [amount, setAmount] = useState('');
  const [transactionId, setTransactionId] = useState('');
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

      // First check if the user has a row in user_financials
      const { data: existingUser, error: fetchError } = await supabase
        .from('user_financials')
        .select('*')
        .eq('email', user.email)
        .single();

      if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 is "no rows" error
        throw new Error('Error checking user data');
      }

      let updateError;
      
      if (existingUser) {
        // Update existing row
        const { error } = await supabase
          .from('user_financials')
          .update({
            invested_amount: parseFloat(amount),
            transaction_id: transactionId,
            updated_at: new Date().toISOString()
          })
          .eq('email', user.email);
        
        updateError = error;
      } else {
        // Insert new row
        const { error } = await supabase
          .from('user_financials')
          .insert([{
            email: user.email,
            invested_amount: parseFloat(amount),
            transaction_id: transactionId,
            daily_profit: 0,
            total_profit: 0,
            referral_commission: 0,
            num_referrals: 0,
            updated_at: new Date().toISOString()
          }]);
        
        updateError = error;
      }

      if (updateError) {
        throw new Error('Failed to save deposit information');
      }

      setShowSuccess(true);
      
    } catch (error) {
      console.error('Error:', error);
      alert(error.message || 'Error processing deposit. Please try again.');
    } finally {
      setLoading(false);
    }
    };
  
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white font-sans flex flex-col items-center justify-center p-8">
        <div className="bg-slate-800 rounded-2xl shadow-xl p-8 w-full max-w-md text-center">
          <h2 className="text-3xl font-bold mb-4 text-green-400">🎉 Thank You!</h2>
          <p className="text-lg mb-6">
            Your deposit of {amount} USDT has been recorded.
            We will verify your transaction and activate your investment shortly.
          </p>
          <p className="mb-8 text-slate-400">
            Transaction ID: <span className="text-yellow-400 font-mono">{transactionId}</span>
          </p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-green-500 hover:bg-green-400 px-6 py-3 rounded-xl font-bold text-black"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white font-sans flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-8 text-green-400">💸 Deposit USDT</h1>
      <div className="bg-slate-800 rounded-2xl shadow-xl p-8 w-full max-w-md mb-8">
        <div className="mb-6">
          <span className="font-semibold">Send USDT to this wallet address (TRC20):</span>
          <div className="bg-slate-700 p-3 rounded-lg mt-2 select-all text-yellow-400 font-mono break-all">
            {USDT_WALLET_ADDRESS}
          </div>
          <p className="text-sm text-slate-400 mt-2">
            Click to copy. After sending, enter the amount and transaction ID below.
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Amount (USDT):</label>
            <input
              type="number"
              min="1"
              step="any"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="w-full p-3 rounded-lg bg-slate-700 placeholder-slate-400 text-white"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Transaction ID:</label>
            <input
              type="text"
              value={transactionId}
              onChange={e => setTransactionId(e.target.value)}
              placeholder="Paste transaction ID"
              className="w-full p-3 rounded-lg bg-slate-700 placeholder-slate-400 text-white"
              required
              disabled={loading}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-green-500 hover:bg-green-400 w-full py-3 rounded-xl font-bold text-black disabled:opacity-50 mt-4"
          >
            {loading ? 'Processing...' : 'Submit Deposit'}
          </button>
        </form>
        
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-6 text-slate-400 hover:text-slate-300 text-sm text-center w-full"
        >
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}