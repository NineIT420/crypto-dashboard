import { supabase } from './supabase';
import { CachedCoin, PricePoint } from '@/types/coin';

const CACHE_DURATION_MINUTES = 2;

// Check if cached data is fresh (within 2 minutes)
export async function isCacheFresh(): Promise<boolean> {
  // For development without Supabase, always return false to fetch fresh data
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    return false;
  }

  const { data, error } = await supabase
    .from('coins')
    .select('last_synced_at')
    .order('last_synced_at', { ascending: false })
    .limit(1)
    .single();

  if (error || !data) {
    return false;
  }

  const lastSynced = new Date(data.last_synced_at);
  const now = new Date();
  const diffMinutes = (now.getTime() - lastSynced.getTime()) / 1000 / 60;

  return diffMinutes < CACHE_DURATION_MINUTES;
}

// Get cached coins from database
export async function getCachedCoins(): Promise<CachedCoin[]> {
  // For development without Supabase, return empty array
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    return [];
  }

  const { data, error } = await supabase
    .from('coins')
    .select('*')
    .order('market_cap_rank', { ascending: true });

  if (error) {
    console.error('Error fetching cached coins:', error);
    return [];
  }

  return data || [];
}

// Upsert coin data to database
export async function upsertCoins(coins: { id: string; symbol: string; name: string; image: string; market_cap_rank: number }[]): Promise<void> {
  // For development without Supabase, skip database operations
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    console.log('Skipping database upsert - Supabase not configured');
    return;
  }

  const coinsData = coins.map((coin) => ({
    id: coin.id,
    symbol: coin.symbol,
    name: coin.name,
    image_url: coin.image,
    market_cap_rank: coin.market_cap_rank,
    last_synced_at: new Date().toISOString(),
  }));

  const { error } = await supabase
    .from('coins')
    .upsert(coinsData, { onConflict: 'id' });

  if (error) {
    console.error('Error upserting coins:', error);
    throw error;
  }
}

// Get cached price data for a specific coin
export async function getCachedPrices(
  coinId: string,
  limit: number = 100
): Promise<PricePoint[]> {
  // For development without Supabase, return empty array
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    return [];
  }

  const { data, error } = await supabase
    .from('prices')
    .select('*')
    .eq('coin_id', coinId)
    .order('ts', { ascending: false })
    .limit(limit);

  if (error) {
    console.error('Error fetching cached prices:', error);
    return [];
  }

  return data || [];
}

// Upsert price data to database
export async function upsertPrices(
  coinId: string,
  prices: [number, number][]
): Promise<void> {
  // For development without Supabase, skip database operations
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    console.log('Skipping price upsert - Supabase not configured');
    return;
  }

  // Limit to last 200 points to avoid bloating the database
  const pricesData = prices.slice(-200).map(([timestamp, price]) => ({
    coin_id: coinId,
    ts: new Date(timestamp).toISOString(),
    price: price,
  }));

  const { error } = await supabase
    .from('prices')
    .upsert(pricesData, { onConflict: 'coin_id,ts' });

  if (error) {
    console.error('Error upserting prices:', error);
    throw error;
  }
}

// Clean up old price data (older than 30 days)
export async function cleanupOldPrices(): Promise<void> {
  // For development without Supabase, skip cleanup
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder')) {
    return;
  }

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { error } = await supabase
    .from('prices')
    .delete()
    .lt('ts', thirtyDaysAgo.toISOString());

  if (error) {
    console.error('Error cleaning up old prices:', error);
  }
}

