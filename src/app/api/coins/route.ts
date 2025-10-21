import { NextRequest, NextResponse } from 'next/server';
import { fetchTopCoins } from '@/lib/coingecko';
import { isCacheFresh, getCachedCoins, upsertCoins } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const timeframe = (searchParams.get('timeframe') || '24h') as '24h' | '7d';

    // Check if cache is fresh
    const cacheFresh = await isCacheFresh();

    if (cacheFresh) {
      // Use cached data
      const cachedCoins = await getCachedCoins();
      
      if (cachedCoins.length > 0) {
        // Still need to fetch from CoinGecko for live prices and sparklines
        // but we can indicate the data source
        const liveData = await fetchTopCoins(timeframe);
        return NextResponse.json({ 
          coins: liveData, 
          source: 'cache-refreshed' 
        });
      }
    }

    // Fetch fresh data from CoinGecko
    const coins = await fetchTopCoins(timeframe);

    // Update cache
    await upsertCoins(coins);

    return NextResponse.json({ 
      coins, 
      source: 'api' 
    });
  } catch (error) {
    console.error('Error fetching coins:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cryptocurrency data. Please try again later.' },
      { status: 500 }
    );
  }
}


