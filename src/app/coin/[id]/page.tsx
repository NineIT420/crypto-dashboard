'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { CoinDetails, MarketChartData, Timeframe } from '@/types/coin';
import PriceChart from '@/components/PriceChart';
import TimeframeToggle from '@/components/TimeframeToggle';
import ErrorMessage from '@/components/ErrorMessage';

export default function CoinDetailPage() {
  const params = useParams();
  const router = useRouter();
  const coinId = params.id as string;

  const [details, setDetails] = useState<CoinDetails | null>(null);
  const [chartData, setChartData] = useState<MarketChartData | null>(null);
  const [timeframe, setTimeframe] = useState<Timeframe>('24h');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCoinData = async (tf: Timeframe) => {
    setLoading(true);
    setError(null);

    try {
      const days = tf === '24h' ? 1 : 7;
      const response = await fetch(`/api/coins/${coinId}?days=${days}`);

      if (!response.ok) {
        throw new Error('Failed to fetch coin data');
      }

      const data = await response.json();
      setDetails(data.details);
      setChartData(data.chartData);
    } catch (err) {
      setError('Failed to load coin details. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoinData(timeframe);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coinId, timeframe]);

  const handleTimeframeChange = (newTimeframe: Timeframe) => {
    setTimeframe(newTimeframe);
  };

  if (loading) {
    return (
      <div className="min-h-screen crypto-pattern relative">
        {/* Animated Background Orbs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-blue-500/15 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-10 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>

        <div className="container mx-auto px-4 py-8 relative z-10">
          <div className="animate-pulse">
            {/* Back Button Skeleton */}
            <div className="h-12 bg-gradient-to-r from-gray-200 to-gray-300 rounded-xl w-48 mb-8 shimmer"></div>
            
            {/* Hero Card Skeleton */}
            <div className="gradient-border p-8 mb-8">
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full shimmer"></div>
                <div className="flex-1">
                  <div className="h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg mb-3 shimmer"></div>
                  <div className="h-6 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg w-48 shimmer"></div>
                </div>
              </div>
              
              {/* Stats Skeleton */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="glass-card p-6 rounded-2xl border border-gray-200">
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-3 shimmer"></div>
                  <div className="h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-3 shimmer"></div>
                  <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded w-32 shimmer"></div>
                </div>
                <div className="glass-card p-6 rounded-2xl border border-gray-200">
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-3 shimmer"></div>
                  <div className="h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded shimmer"></div>
                </div>
                <div className="glass-card p-6 rounded-2xl border border-gray-200">
                  <div className="h-4 bg-gradient-to-r from-gray-200 to-gray-300 rounded mb-3 shimmer"></div>
                  <div className="h-10 bg-gradient-to-r from-gray-200 to-gray-300 rounded shimmer"></div>
                </div>
              </div>
            </div>

            {/* Chart Skeleton */}
            <div className="gradient-border p-8">
              <div className="h-8 bg-gradient-to-r from-gray-200 to-gray-300 rounded-lg w-64 mb-6 shimmer"></div>
              <div className="h-96 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl shimmer"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !details || !chartData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <ErrorMessage message={error || 'Failed to load coin details'} onRetry={() => fetchCoinData(timeframe)} />
      </div>
    );
  }

  const currentPrice = details.market_data?.current_price.usd || details.current_price;
  const marketCap = details.market_data?.market_cap.usd || details.market_cap;
  const volume = details.market_data?.total_volume.usd || details.total_volume;
  const priceChange24h = details.market_data?.price_change_percentage_24h || details.price_change_percentage_24h || 0;
  const priceChange7d = details.market_data?.price_change_percentage_7d || details.price_change_percentage_7d_in_currency || 0;
  
  const priceChange = timeframe === '24h' ? priceChange24h : priceChange7d;
  const isPositive = priceChange >= 0;

  // Get image URL (handle both string and object formats)
  const getImageUrl = () => {
    if (!details.image) return '';
    if (typeof details.image === 'string') return details.image;
    return details.image.large || details.image.small || details.image.thumb || '';
  };
  const imageUrl = getImageUrl();

  // Get description (first 200 characters)
  const description = details.description?.en
    ? details.description.en.replace(/<[^>]*>/g, '').substring(0, 300) + '...'
    : 'No description available.';

  return (
    <div className="min-h-screen crypto-pattern relative">
      {/* Animated Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-20 right-10 w-96 h-96 rounded-full blur-3xl animate-float ${
          isPositive ? 'bg-green-500/15' : 'bg-red-500/15'
        }`}></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Enhanced Back Button */}
        <button
          onClick={() => router.push('/')}
          className="mb-8 group flex items-center gap-2 px-5 py-3 glass-card text-gray-700 hover:text-blue-600 transition-all rounded-xl border border-gray-200 hover:border-blue-300 hover-lift"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="font-semibold">Back to Home</span>
        </button>

        {/* Hero Card with Gradient Border */}
        <div className="gradient-border p-8 mb-8 relative overflow-hidden">
          {/* Decorative Gradient Background */}
          <div className={`absolute top-0 right-0 w-1/2 h-full opacity-5 bg-gradient-to-l ${
            isPositive ? 'from-green-500' : 'from-red-500'
          } to-transparent`}></div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-6">
              <div className="flex items-center space-x-6">
                {/* Enhanced Coin Image */}
                <div className="relative group">
                  {imageUrl ? (
                    <div className="relative">
                      <div className={`absolute inset-0 rounded-full blur-xl ${
                        isPositive ? 'bg-green-500/30' : 'bg-red-500/30'
                      } group-hover:blur-2xl transition-all glow-pulse`}></div>
                      <Image
                        src={imageUrl}
                        alt={details.name}
                        width={96}
                        height={96}
                        className="rounded-full relative z-10 ring-4 ring-white shadow-2xl group-hover:scale-110 transition-transform"
                        unoptimized
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  ) : (
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full blur-xl bg-blue-500/30 glow-pulse"></div>
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold relative z-10 ring-4 ring-white shadow-2xl">
                        {details.symbol?.charAt(0).toUpperCase()}
                      </div>
                    </div>
                  )}
                  {/* Live Indicator */}
                  <div className="absolute -bottom-2 -right-2 z-20">
                    <div className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-500 px-3 py-1 rounded-full text-white text-xs font-bold shadow-lg">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      LIVE
                    </div>
                  </div>
                </div>

                <div>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 mb-2">
                    {details.name}
                  </h1>
                  <div className="flex items-center flex-wrap gap-3">
                    <span className="text-xl text-gray-600 uppercase font-bold tracking-wide">{details.symbol}</span>
                    <span className="text-sm font-bold text-gray-600 bg-gradient-to-br from-gray-100 to-gray-200 px-4 py-2 rounded-xl shadow-md">
                      Rank #{details.market_cap_rank}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Price Card */}
              <div className="glass-card p-6 rounded-2xl border border-gray-200 hover-lift group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Current Price</p>
                  </div>
                  <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 mb-3">
                    ${currentPrice?.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                  <div className="flex items-center gap-2">
                    <div
                      className={`inline-flex items-center px-4 py-2 rounded-xl font-bold shadow-lg ${
                        isPositive 
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                          : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                      }`}
                    >
                      <span className="text-xl mr-1">{isPositive ? '↑' : '↓'}</span>
                      <span className="text-base">{Math.abs(priceChange).toFixed(3)}%</span>
                    </div>
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                      {timeframe}
                    </span>
                  </div>
                </div>
              </div>

              {/* Market Cap Card */}
              <div className="glass-card p-6 rounded-2xl border border-gray-200 hover-lift group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Market Cap</p>
                  </div>
                  <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                    ${(marketCap / 1e9).toFixed(2)}B
                  </p>
                  <p className="text-xs text-gray-500 mt-2 font-medium">
                    {(marketCap / 1e9).toLocaleString(undefined, { maximumFractionDigits: 0 })} Million USD
                  </p>
                </div>
              </div>

              {/* Volume Card */}
              <div className="glass-card p-6 rounded-2xl border border-gray-200 hover-lift group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-3">
                    <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">24h Volume</p>
                  </div>
                  <p className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600">
                    ${(volume / 1e9).toFixed(2)}B
                  </p>
                  <p className="text-xs text-gray-500 mt-2 font-medium">
                    {((volume / marketCap) * 100).toFixed(2)}% of Market Cap
                  </p>
                </div>
              </div>
            </div>

            {/* Enhanced Description */}
            {description && (
              <div className="pt-8 border-t-2 border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">
                    About {details.name}
                  </h2>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-blue-100">
                  <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced Chart Card */}
        <div className="gradient-border p-8 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-500/5 to-transparent rounded-full blur-2xl"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-500/5 to-transparent rounded-full blur-2xl"></div>

          <div className="relative z-10">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                  Price Chart
                </h2>
              </div>
              <TimeframeToggle timeframe={timeframe} onChange={handleTimeframeChange} />
            </div>

            {chartData.prices && chartData.prices.length > 0 ? (
              <PriceChart data={chartData.prices} coinName={details.name} />
            ) : (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full mb-4">
                  <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <p className="text-gray-500 text-lg font-medium">No chart data available</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

