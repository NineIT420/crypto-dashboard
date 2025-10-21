import { fetchTopCoins } from '@/lib/coingecko';
import { isCacheFresh, getCachedCoins, upsertCoins } from '@/lib/db';
import CoinList from '@/components/CoinList';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import ErrorMessage from '@/components/ErrorMessage';
import { Suspense } from 'react';

async function getCoins() {
  try {
    // Check if cache is fresh
    const cacheFresh = await isCacheFresh();
    
    if (cacheFresh) {
      // Use cached data
      const cachedCoins = await getCachedCoins();
      if (cachedCoins.length > 0) {
        // Still fetch from CoinGecko for live prices and sparklines
        // but we can indicate the data source
        const liveData = await fetchTopCoins('24h');
        return liveData;
      }
    }
    
    // Fetch fresh data from CoinGecko
    const coins = await fetchTopCoins('24h');
    
    // Update cache
    await upsertCoins(coins);
    return coins;
  } catch (error) {
    console.error('Error fetching coins:', error);
    return null;
  }
}

export default async function Home() {
  const coins = await getCoins();

  if (!coins) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message="Failed to load cryptocurrency data. Please check your API configuration and try again." />
      </div>
    );
  }

  return (
    <div className="min-h-screen crypto-pattern">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Hero Section */}
      <div className="relative animate-gradient text-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl font-bold text-white/5">₿</div>
          <div className="absolute top-20 right-20 text-7xl font-bold text-white/5">Ξ</div>
          <div className="absolute bottom-10 left-1/4 text-6xl font-bold text-white/5">◈</div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Animated Logo/Icon */}
            <div className="inline-flex items-center justify-center w-24 h-24 glass-card rounded-3xl mb-8 glow-pulse animate-float">
              <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>

            {/* Main Heading with Neon Effect */}
            <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight neon-text">
              Crypto Market
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 mt-2 animate-scale-pulse">
                Dashboard
              </span>
    </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
              Track the top 10 cryptocurrencies with <span className="font-semibold text-cyan-300">real-time prices</span>, 
              <span className="font-semibold text-blue-300"> interactive charts</span>, and 
              <span className="font-semibold text-purple-300"> detailed market insights</span>
            </p>

            {/* Feature Pills with Glow */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <div className="group flex items-center gap-2 glass-card px-5 py-3 rounded-full border border-white/30 hover:border-cyan-300/50 transition-all hover-lift">
                <svg className="w-5 h-5 text-cyan-300 group-hover:animate-spin-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="text-sm font-semibold">Live Data</span>
              </div>
              <div className="group flex items-center gap-2 glass-card px-5 py-3 rounded-full border border-white/30 hover:border-blue-300/50 transition-all hover-lift">
                <svg className="w-5 h-5 text-blue-300 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                <span className="text-sm font-semibold">Interactive Charts</span>
              </div>
              <div className="group flex items-center gap-2 glass-card px-5 py-3 rounded-full border border-white/30 hover:border-purple-300/50 transition-all hover-lift">
                <svg className="w-5 h-5 text-purple-300 group-hover:animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
                <span className="text-sm font-semibold">Smart Caching</span>
              </div>
            </div>

            {/* Stats with Glow Effect */}
            <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto pt-12">
              <div className="glass-card p-6 rounded-2xl border border-white/30 hover-lift group">
                <div className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-br from-cyan-300 to-blue-400 group-hover:scale-110 transition-transform">10</div>
                <div className="text-sm text-white/80 font-medium">Top Coins</div>
              </div>
              <div className="glass-card p-6 rounded-2xl border border-white/30 hover-lift group">
                <div className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-br from-blue-300 to-purple-400 group-hover:scale-110 transition-transform">24/7</div>
                <div className="text-sm text-white/80 font-medium">Live Updates</div>
              </div>
              <div className="glass-card p-6 rounded-2xl border border-white/30 hover-lift group">
                <div className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-br from-purple-300 to-pink-400 group-hover:scale-110 transition-transform">2min</div>
                <div className="text-sm text-white/80 font-medium">Cache</div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Border */}
        <div className="h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>

      </div>

      {/* Features Section with Gradient Cards */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="gradient-border p-6 hover-lift group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">Real-Time Prices</h3>
              <p className="text-gray-600 leading-relaxed">
                Get up-to-date cryptocurrency prices with automatic refresh every 2 minutes. Never miss a market movement.
              </p>
            </div>
          </div>

          <div className="gradient-border p-6 hover-lift group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">Interactive Charts</h3>
              <p className="text-gray-600 leading-relaxed">
                Zoom, scroll, and analyze price movements with professional-grade charts. Even 0.01% changes are visible.
              </p>
            </div>
          </div>

          <div className="gradient-border p-6 hover-lift group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-12 transition-transform shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">Smart Search</h3>
              <p className="text-gray-600 leading-relaxed">
                Instantly filter and find cryptocurrencies by name or symbol. Lightning-fast client-side search.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Section */}
      <div className="container mx-auto px-4 pb-16 relative z-10">
        <div className="mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-3">
                Market Overview
              </h2>
              <p className="text-gray-600 text-lg">
                Top 10 cryptocurrencies by market capitalization
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 bg-gradient-to-r from-green-50 to-emerald-50 px-5 py-3 rounded-full border-2 border-green-200 shadow-lg">
                <div className="relative">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <div className="absolute inset-0 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                </div>
                <span className="text-sm font-bold text-green-700">LIVE</span>
              </div>
            </div>
          </div>
        </div>

        <Suspense fallback={<LoadingSkeleton />}>
          <CoinList initialCoins={coins} initialTimeframe="24h" />
        </Suspense>
      </div>
    </div>
  );
}