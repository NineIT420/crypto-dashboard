'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Coin, Timeframe } from '@/types/coin';
import Sparkline from './Sparkline';

interface CoinCardProps {
  coin: Coin;
  timeframe: Timeframe;
}

export default function CoinCard({ coin, timeframe }: CoinCardProps) {
  const priceChange = timeframe === '24h' 
    ? coin.price_change_percentage_24h 
    : coin.price_change_percentage_7d_in_currency;
  
  const isPositive = (priceChange || 0) >= 0;
  const sparklineData = coin.sparkline_in_7d?.price || [];

  return (
    <Link 
      href={`/coin/${coin.id}`}
      className="block bg-white rounded-xl shadow-lg hover-lift border border-gray-200 p-6 group relative overflow-hidden"
    >
      {/* Animated Background Gradient */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${
        isPositive ? 'from-green-50 to-emerald-50' : 'from-red-50 to-pink-50'
      }`}></div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Image
                src={coin.image}
                alt={coin.name}
                width={48}
                height={48}
                className="rounded-full group-hover:scale-110 transition-transform ring-2 ring-gray-100 group-hover:ring-blue-200"
              />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-2 border-white group-hover:scale-125 transition-transform"></div>
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition-colors">{coin.name}</h3>
              <p className="text-sm text-gray-500 uppercase font-medium">{coin.symbol}</p>
            </div>
          </div>
          <span className="text-xs font-bold text-gray-600 bg-gradient-to-br from-gray-100 to-gray-200 px-3 py-1.5 rounded-lg group-hover:from-blue-100 group-hover:to-purple-100 group-hover:text-blue-700 transition-all">
            #{coin.market_cap_rank}
          </span>
        </div>

        <div className="mb-4">
          <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 group-hover:from-blue-600 group-hover:to-purple-600 transition-all">
            ${coin.current_price.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>
          <div className="flex items-center gap-2 mt-3">
            <div
              className={`inline-flex items-center px-3 py-1.5 rounded-xl text-sm font-bold shadow-md ${
                isPositive 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white' 
                  : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
              }`}
            >
              <span className="text-lg mr-1">{isPositive ? '↑' : '↓'}</span>
              {Math.abs(priceChange || 0).toFixed(3)}%
            </div>
            <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
              {timeframe}
            </span>
          </div>
        </div>

        {sparklineData.length > 0 && (
          <div className="mt-4 p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg group-hover:from-blue-50 group-hover:to-purple-50 transition-all">
            <Sparkline data={sparklineData} isPositive={isPositive} />
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-200 group-hover:border-blue-200 transition-colors text-xs">
          <div className="flex justify-between mb-2">
            <span className="text-gray-500 font-medium">Market Cap</span>
            <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              ${(coin.market_cap / 1e9).toFixed(2)}B
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 font-medium">Volume (24h)</span>
            <span className="font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
              ${(coin.total_volume / 1e9).toFixed(2)}B
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}


