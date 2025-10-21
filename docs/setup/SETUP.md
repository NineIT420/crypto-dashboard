# Quick Setup Guide

Follow these steps to get the Crypto Mini-Dashboard running locally.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Supabase

### Option A: Cloud Supabase (Recommended)

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click "New Project" and fill in the details
3. Wait for the project to be provisioned (~2 minutes)
4. Once ready, go to **Settings** → **API**
5. Copy these values:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJhbG...`)

### Option B: Local Supabase

```bash
npx supabase init
npx supabase start
```

## Step 3: Create Database Tables

1. Open your Supabase project dashboard
2. Go to **SQL Editor** (left sidebar)
3. Click **New query**
4. Copy the entire contents of `supabase/schema.sql`
5. Paste and click **Run**

You should see: "Success. No rows returned"

## Step 4: Configure Environment Variables

Create a file named `.env.local` in the project root:

```bash
# Copy the template
cat > .env.local << 'EOF'
# Supabase Configuration (Required)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# CoinGecko API Key (Optional - leave empty for free tier)
CG_API_KEY=
EOF
```

**Replace** `your_supabase_project_url_here` and `your_supabase_anon_key_here` with the values from Step 2.

### Getting a CoinGecko API Key (Optional)

1. Go to [CoinGecko API](https://www.coingecko.com/en/api)
2. Sign up for a free Demo account
3. Get your API key from the dashboard
4. Add it to `.env.local` as `CG_API_KEY=your_key_here`

**Note:** You can run the app without a CoinGecko API key, but rate limits will be stricter.

## Step 5: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

You should see the top 10 cryptocurrencies with live data!

## Troubleshooting

### "Failed to fetch cryptocurrency data"

**Check:**
1. Is your `.env.local` file created with the correct values?
2. Are the Supabase credentials correct?
3. Is your Supabase project active?

**Fix:**
```bash
# Verify environment variables are loaded
cat .env.local

# Check if Next.js can read them
# Restart the dev server
npm run dev
```

### "Missing Supabase environment variables"

You forgot to create `.env.local` or it's not in the project root.

```bash
# Verify file exists
ls -la .env.local

# Should be in the same directory as package.json
```

### Database errors

**Run the schema again:**
1. Go to Supabase SQL Editor
2. Paste contents of `supabase/schema.sql`
3. Click **Run**

**Check if tables exist:**
```sql
SELECT * FROM coins LIMIT 1;
SELECT * FROM prices LIMIT 1;
```

### Images not loading

The `next.config.ts` should include CoinGecko domains. Check that it has:

```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'assets.coingecko.com',
      pathname: '/coins/images/**',
    },
  ],
}
```

## Verification Checklist

- [ ] `npm install` completed successfully
- [ ] Supabase project created
- [ ] Database schema executed in SQL Editor
- [ ] `.env.local` file created with correct credentials
- [ ] `npm run dev` starts without errors
- [ ] Homepage shows 10 cryptocurrency cards
- [ ] Clicking a coin shows the details page
- [ ] Charts are visible and interactive
- [ ] Search bar filters coins

## Next Steps

- Click on a coin to see detailed charts
- Toggle between 24h and 7d views
- Search for specific cryptocurrencies
- Check the footer attribution to CoinGecko

## Need Help?

1. Check the main [README.md](./README.md) for detailed documentation
2. Review Supabase logs in the dashboard
3. Check browser console for JavaScript errors
4. Verify CoinGecko API status at [status.coingecko.com](https://status.coingecko.com)

---

**Expected first load:**
- The app fetches data from CoinGecko (~2-3 seconds)
- Data is cached in Supabase
- Subsequent loads use cached data (instant)
- Cache refreshes every 2 minutes automatically


