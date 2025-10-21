'use client';

import { useState, useMemo } from 'react';
import { Coin, Timeframe } from '@/types/coin';
import CoinCard from './CoinCard';
import SearchBar from './SearchBar';
import TimeframeToggle from './TimeframeToggle';

interface CoinListProps {
  initialCoins: Coin[];
  initialTimeframe: Timeframe;
}

export default function CoinList({ initialCoins, initialTimeframe }: CoinListProps) {
  const [coins, setCoins] = useState<Coin[]>(initialCoins);
  const [timeframe, setTimeframe] = useState<Timeframe>(initialTimeframe);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  // Filter coins based on search query
  const filteredCoins = useMemo(() => {
    if (!searchQuery.trim()) return coins;
    
    const query = searchQuery.toLowerCase();
    return coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(query) ||
        coin.symbol.toLowerCase().includes(query)
    );
  }, [coins, searchQuery]);

  // Handle timeframe change
  const handleTimeframeChange = async (newTimeframe: Timeframe) => {
    setTimeframe(newTimeframe);
    setLoading(true);

    try {
      const response = await fetch(`/api/coins?timeframe=${newTimeframe}`);
      const data = await response.json();
      setCoins(data.coins);
    } catch (error) {
      console.error('Error fetching coins:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex-1 max-w-md">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name or symbol..."
          />
        </div>
        <TimeframeToggle timeframe={timeframe} onChange={handleTimeframeChange} />
      </div>

      {loading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      {filteredCoins.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No coins found matching &quot;{searchQuery}&quot;
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCoins.map((coin) => (
          <CoinCard key={coin.id} coin={coin} timeframe={timeframe} />
        ))}
      </div>
    </div>
  );
}


