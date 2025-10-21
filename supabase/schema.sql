-- Crypto Dashboard - Supabase Schema
-- 
-- This schema creates two tables for caching cryptocurrency data:
-- 1. coins: Stores basic coin information
-- 2. prices: Stores historical price data points

-- Coins table: stores metadata for each cryptocurrency
create table if not exists public.coins (
  id text primary key,           -- CoinGecko id, e.g. 'bitcoin'
  symbol text not null,          -- Coin symbol, e.g. 'btc'
  name text not null,            -- Full name, e.g. 'Bitcoin'
  image_url text,                -- Logo/image URL
  market_cap_rank int,           -- Market cap rank
  last_synced_at timestamptz default now()  -- Last time data was synced from API
);

-- Prices table: stores time-series price data
create table if not exists public.prices (
  coin_id text references public.coins(id) on delete cascade,
  ts timestamptz not null,       -- Timestamp of the price point
  price numeric not null,        -- Price in USD
  primary key (coin_id, ts)
);

-- Create indexes for better query performance
create index if not exists idx_coins_last_synced on public.coins(last_synced_at);
create index if not exists idx_prices_coin_ts on public.prices(coin_id, ts desc);

-- RLS (Row Level Security) Configuration
-- For this demo/test, RLS is disabled for simplicity
-- In production, you would enable RLS and add appropriate policies
alter table public.coins disable row level security;
alter table public.prices disable row level security;

-- Optional: Enable RLS with simple policies
-- alter table public.coins enable row level security;
-- alter table public.prices enable row level security;
-- 
-- create policy "Allow public read access" on public.coins
--   for select using (true);
-- 
-- create policy "Allow public read access" on public.prices
--   for select using (true);
-- 
-- For writes, use service role key in API routes

-- Sample query to check data:
-- select * from public.coins order by market_cap_rank;
-- select * from public.prices where coin_id = 'bitcoin' order by ts desc limit 100;


