// Type definitions for cryptocurrency data

export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  price_change_percentage_24h?: number;
  price_change_percentage_7d_in_currency?: number;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface CoinDetails extends Coin {
  image: string | {
    thumb?: string;
    small?: string;
    large?: string;
  };
  description?: {
    en: string;
  };
  market_data?: {
    current_price: {
      usd: number;
    };
    market_cap: {
      usd: number;
    };
    total_volume: {
      usd: number;
    };
    price_change_percentage_24h: number;
    price_change_percentage_7d: number;
  };
}

export interface MarketChartData {
  prices: [number, number][]; // [timestamp, price]
  market_caps?: [number, number][];
  total_volumes?: [number, number][];
}

export interface CachedCoin {
  id: string;
  symbol: string;
  name: string;
  image_url: string;
  market_cap_rank: number;
  last_synced_at: string;
}

export interface PricePoint {
  coin_id: string;
  ts: string;
  price: number;
}

export type Timeframe = '24h' | '7d';

