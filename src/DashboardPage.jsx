import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from './utils/supabaseClient.js';

function StatCard({ label, value, icon, color }) {
  return (
    <div className={`flex flex-col items-center bg-slate-800 rounded-2xl shadow-xl p-6 min-w-[150px] ${color}`}>
      <div className="text-3xl mb-2">{icon}</div>
      <div className="text-lg font-semibold mb-1">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userEmail, setUserEmail] = useState(null);

  // Get the current user on mount
  useEffect(() => {
    async function fetchUser() {
      const { data, error } = await supabase.auth.getUser();
      if (data?.user?.email) {
        setUserEmail(data.user.email);
      } else {
        setError('User not logged in.');
        setLoading(false);
      }
    }
    fetchUser();
  }, []);

  // Fetch user financials when userEmail is set
  useEffect(() => {
    async function fetchData() {
      if (!userEmail) return;
      setLoading(true);
      setError('');
      const { data, error } = await supabase
        .from('user_financials')
        .select('*')
        .eq('email', userEmail)
        .single();
      if (error) {
        setError('Could not fetch your data.');
        setUserData(null);
      } else {
        setUserData(data);
      }
      setLoading(false);
    }
    fetchData();
  }, [userEmail]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white font-sans flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-8 text-yellow-400">👤 Dashboard</h1>
      {loading ? (
        <div className="text-lg text-slate-300">Loading...</div>
      ) : error ? (
        <div className="text-red-500 font-semibold">{error}</div>
      ) : userData ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 w-full max-w-4xl">
            <StatCard label="Name" value={userData.name} icon="👤" color="" />
            <StatCard label="Invested Amount" value={`$${userData.invested_amount ?? 0}`} icon="💸" color="" />
            <StatCard label="Total Profit" value={`$${userData.total_profit ?? 0}`} icon="📈" color="" />
            <StatCard label="Today's Profit" value={`$${userData.daily_profit ?? 0}`} icon="⚡" color="" />
            <StatCard label="Referral Commission" value={`$${userData.referral_commission ?? 0}`} icon="🎁" color="" />
            <StatCard label="Referrals" value={userData.num_referrals ?? 0} icon="🤝" color="" />
          </div>
          <div className="flex gap-4">
            <button onClick={() => navigate('/deposit')} className="bg-green-500 hover:bg-green-400 px-6 py-2 rounded-xl font-bold text-black">Deposit</button>
            <button onClick={() => navigate('/withdraw')} className="bg-yellow-400 hover:bg-yellow-300 px-6 py-2 rounded-xl font-bold text-black">Withdraw</button>
          </div>
        </>
      ) : null}
    </div>
  );
}