import { Coin, CoinDetails, MarketChartData } from '@/types/coin';

const BASE_URL = 'https://api.coingecko.com/api/v3';
const API_KEY = process.env.CG_API_KEY;

// Helper to add API key if available
function getHeaders() {
  const headers: HeadersInit = {
    'Accept': 'application/json',
  };
  if (API_KEY) {
    headers['x-cg-demo-api-key'] = API_KEY;
  }
  return headers;
}

// Fetch top 10 coins with sparkline data
export async function fetchTopCoins(timeframe: '24h' | '7d' = '24h'): Promise<Coin[]> {
  const priceChangeParam = timeframe === '24h' ? '24h' : '7d';
  
  const url = new URL(`${BASE_URL}/coins/markets`);
  url.searchParams.append('vs_currency', 'usd');
  url.searchParams.append('order', 'market_cap_desc');
  url.searchParams.append('per_page', '10');
  url.searchParams.append('page', '1');
  url.searchParams.append('sparkline', 'true');
  url.searchParams.append('price_change_percentage', `${priceChangeParam}`);
  url.searchParams.append('x_cg_demo_api_key', API_KEY || '');

  const response = await fetch(url.toString(), {
    headers: getHeaders(),
    next: { revalidate: 120 }, // Cache for 2 minutes
  });

  if (!response.ok) {
    throw new Error(`CoinGecko API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Fetch detailed information for a specific coin
export async function fetchCoinDetails(coinId: string): Promise<CoinDetails> {
  const url = `${BASE_URL}/coins/${coinId}`;
  
  const response = await fetch(url, {
    headers: getHeaders(),
    next: { revalidate: 120 }, // Cache for 2 minutes
  });

  if (!response.ok) {
    throw new Error(`CoinGecko API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

// Fetch market chart data (price history)
export async function fetchMarketChart(
  coinId: string,
  days: number = 1
): Promise<MarketChartData> {
  const url = new URL(`${BASE_URL}/coins/${coinId}/market_chart`);
  url.searchParams.append('vs_currency', 'usd');
  url.searchParams.append('days', days.toString());
  url.searchParams.append('x_cg_demo_api_key', API_KEY || '');

  const response = await fetch(url, {
    headers: getHeaders(),
    next: { revalidate: 120 }, // Cache for 2 minutes
  });

  if (!response.ok) {
    throw new Error(`CoinGecko API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

