import { useNavigate } from 'react-router-dom';
import React from 'react';

export default function LandingPage() {
  const navigate = useNavigate();

  const tiers = [
    {
      name: '🟢 Spark Plan',
      range: '$15 - $34',
      profit: '1.3%',
      withdraw: '15 days'
    },
    {
      name: '🔵 Growth Plan',
      range: '$35 - $59',
      profit: '1.5%',
      withdraw: '10 days'
    },
    {
      name: '🟣 Turbo Plan',
      range: '$60 - $100+',
      profit: '1.7%',
      withdraw: '7 days'
    }
  ];

  return (
    <main className="min-h-screen bg-[#0a0f1f] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] text-white font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/50 border-b border-slate-700/50" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold">
            <span className="bg-gradient-to-r from-yellow-400 to-amber-500 text-transparent bg-clip-text">Safe</span>
            <span className="bg-gradient-to-r from-amber-500 to-yellow-400 text-transparent bg-clip-text">Stake</span>
          </h1>
          <button
            onClick={() => navigate('/login')}
            className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-black px-6 py-2.5 rounded-xl font-semibold transform transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(251,191,36,0.3)] active:scale-[0.98]"
            aria-label="Login"
          >
            Login →
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative flex flex-col items-center text-center px-6 py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
        <div className="relative">
          <span className="inline-block mb-4 px-4 py-2 rounded-full text-sm font-medium bg-green-500/10 text-green-400 border border-green-500/20">
            🌟 Smart Investment, Powered by AI
          </span>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
            Let AI Trade While <br className="hidden md:block" />
            You <span className="text-green-400">Chill!</span>
          </h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Invest once, earn daily — powered by cutting-edge AI trading bots that work 24/7 to maximize your returns.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="group bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 px-8 py-4 rounded-2xl text-white text-lg font-bold transform transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] active:scale-[0.98]"
            aria-label="Start Earning"
          >
            🚀 Start Earning
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </header>

      {/* Tiers Section */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span className="inline-block mb-4 px-4 py-2 rounded-full text-sm font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            📈 Investment Plans
          </span>
          <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
            Choose Your Success Path
          </h3>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Select the investment tier that matches your goals. Higher tiers unlock better rates and faster withdrawals.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div key={i} className="group relative bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300 hover:transform hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-b from-slate-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
              <div className="relative">
                <h4 className="text-2xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 text-transparent bg-clip-text">{tier.name}</h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <span className="text-green-400">💎</span>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Investment Range</p>
                      <p className="font-bold text-white">{tier.range}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                      <span className="text-blue-400">📈</span>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Daily Profit</p>
                      <p className="font-bold text-white">{tier.profit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                      <span className="text-purple-400">⏱️</span>
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">Withdrawal Period</p>
                      <p className="font-bold text-white">{tier.withdraw}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Us */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="relative bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-12 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-50"></div>
          <div className="relative">
            <span className="inline-block mb-4 px-4 py-2 rounded-full text-sm font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20">
              🤝 About Us
            </span>
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
              Built by Experts, Driven by Innovation
            </h3>
            <p className="text-xl leading-relaxed text-slate-300">
              SafeStake is built by a team of AI developers, finance analysts, and blockchain enthusiasts. We are committed to
              democratizing access to high-quality, AI-powered trading systems. Your success is our mission.
            </p>
          </div>
        </div>
      </section>

      {/* Referral Program */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="relative bg-slate-900/50 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-12">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 opacity-50"></div>
          <div className="relative">
            <span className="inline-block mb-4 px-4 py-2 rounded-full text-sm font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
              🎯 Referral Rewards
            </span>
            <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
              Grow Together, Earn More
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-slate-800/50 rounded-2xl p-6 backdrop-blur-sm border border-slate-700/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">15% Commission</h4>
                    <p className="text-slate-400">On each successful referral</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-800/50 rounded-2xl p-6 backdrop-blur-sm border border-slate-700/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <span className="text-2xl">🎁</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">+0.2% Daily Profit</h4>
                    <p className="text-slate-400">For every 3 successful referrals</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span className="inline-block mb-4 px-4 py-2 rounded-full text-sm font-medium bg-green-500/10 text-green-400 border border-green-500/20">
            🗣️ Testimonials
          </span>
          <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
            Success Stories
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {["Ali Raza", "Hina Shahid", "Asif Mehmood"].map((name, i) => (
            <div key={i} className="group relative bg-slate-900/50 backdrop-blur-xl p-8 rounded-3xl border border-slate-700/50 hover:border-slate-600/50 transition-all duration-300">
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-green-500/10 rounded-full flex items-center justify-center backdrop-blur-xl border border-green-500/20">
                  <span>⭐</span>
                </div>
              </div>
              <p className="text-lg text-slate-300 mb-6">"SafeStake changed my life! I started with just $20."</p>
              <footer className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-700/50 flex items-center justify-center">
                  <span className="text-lg">{name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-white">{name}</p>
                  <p className="text-sm text-slate-400">Verified Investor</p>
                </div>
              </footer>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative max-w-7xl mx-auto px-6 py-24 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
        <div className="relative">
          <span className="inline-block mb-4 px-4 py-2 rounded-full text-sm font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            🚀 Get Started Now
          </span>
          <h3 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-slate-400 text-transparent bg-clip-text">
            Ready to let AI make you money?
          </h3>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of successful investors who are already benefiting from our AI-powered trading system.
          </p>
          <button
            onClick={() => navigate('/register')}
            className="group bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 px-8 py-4 rounded-2xl text-white text-lg font-bold transform transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] active:scale-[0.98]"
          >
            Start Your Journey
            <span className="inline-block ml-2 transition-transform group-hover:translate-x-1">→</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto py-8 px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400">
              © 2025 SafeStake. All rights reserved.
            </p>
            <div className="flex gap-6 text-slate-400">
              <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
