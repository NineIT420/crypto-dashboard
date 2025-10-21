# ✅ Installation Checklist

Complete this checklist to get your Crypto Mini-Dashboard running.

---

## Pre-Installation

- [ ] Node.js 18+ installed
- [ ] npm or pnpm available
- [ ] Text editor/IDE ready
- [ ] Terminal/command prompt open

---

## Step 1: Dependencies

```bash
npm install
```

**Expected outcome:**
- ✅ `node_modules/` folder created
- ✅ No error messages
- ✅ `@supabase/supabase-js` installed
- ✅ `recharts` installed
- ✅ All dependencies resolved

**Verify:**
```bash
npm list @supabase/supabase-js recharts
```

**Checklist:**
- [ ] npm install completed successfully
- [ ] No warnings about missing peer dependencies
- [ ] node_modules folder exists

---

## Step 2: Supabase Setup

### Option A: Cloud Supabase (Recommended)

**2.1 Create Account**
- [ ] Go to [supabase.com](https://supabase.com)
- [ ] Sign up (free)
- [ ] Verify email

**2.2 Create Project**
- [ ] Click "New Project"
- [ ] Choose organization
- [ ] Enter project name (e.g., "crypto-dashboard")
- [ ] Set database password (save it!)
- [ ] Choose region (closest to you)
- [ ] Click "Create new project"
- [ ] Wait 2-3 minutes for provisioning

**2.3 Get Credentials**
- [ ] Go to Settings (gear icon)
- [ ] Click "API" in sidebar
- [ ] Find "Project URL" → Copy
- [ ] Find "anon/public" key → Copy

**Save these values:**
```
Project URL: https://xxxxxxxxxxxxx.supabase.co
Anon Key: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Step 3: Environment Variables

**3.1 Create File**
- [ ] In project root, create `.env.local`
- [ ] File should be at same level as `package.json`

**3.2 Add Content**
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_anon_key_here
CG_API_KEY=
```

**3.3 Replace Values**
- [ ] Replace `https://your-project-id.supabase.co` with your actual URL
- [ ] Replace `your_actual_anon_key_here` with your actual key
- [ ] Leave `CG_API_KEY=` empty for now (optional)

**Verify:**
```bash
cat .env.local
# Should show your actual values
```

**Checklist:**
- [ ] `.env.local` file exists
- [ ] File contains correct Supabase URL
- [ ] File contains correct Supabase anon key
- [ ] File is in project root (not in src/)

---

## Step 4: Database Schema

**4.1 Open Supabase Dashboard**
- [ ] Go to your Supabase project
- [ ] Click "SQL Editor" in left sidebar

**4.2 Create Tables**
- [ ] Click "New query"
- [ ] Open `supabase/schema.sql` in your code editor
- [ ] Copy ALL contents
- [ ] Paste into SQL Editor
- [ ] Click "Run" (bottom right)

**Expected outcome:**
```
Success. No rows returned.
```

**4.3 Verify Tables**
Run this query:
```sql
SELECT * FROM coins LIMIT 1;
```

**Expected:**
- ✅ No error (table exists)
- ✅ "0 rows" or "No rows" message is OK

**Checklist:**
- [ ] SQL script ran without errors
- [ ] `coins` table exists
- [ ] `prices` table exists
- [ ] Indexes created

---

## Step 5: Optional - CoinGecko API Key

**Skip this if:**
- You're just testing
- Free tier is enough for you

**Get API Key:**
- [ ] Go to [coingecko.com/en/api](https://www.coingecko.com/en/api)
- [ ] Click "Get Your Free API Key"
- [ ] Sign up
- [ ] Go to dashboard
- [ ] Copy your Demo API key

**Add to .env.local:**
```env
CG_API_KEY=your_api_key_here
```

**Benefits:**
- Higher rate limits (30 calls/min)
- More stable
- Better for testing

**Checklist:**
- [ ] API key obtained (if desired)
- [ ] Added to `.env.local`

---

## Step 6: Start Development Server

```bash
npm run dev
```

**Expected output:**
```
> my-project@0.1.0 dev
> next dev --turbopack

  ▲ Next.js 15.5.6 (Turbopack)
  - Local:        http://localhost:3000
  
✓ Ready in 2.3s
```

**Checklist:**
- [ ] Server starts without errors
- [ ] Shows "Ready in X.Xs"
- [ ] No red error messages
- [ ] Port 3000 is available

---

## Step 7: Verify Installation

**7.1 Open Browser**
- [ ] Go to [http://localhost:3000](http://localhost:3000)

**7.2 Check Home Page**
You should see:
- [ ] "Top 10 Cryptocurrencies" heading
- [ ] 10 coin cards in a grid
- [ ] Coin logos loading
- [ ] Prices displayed
- [ ] Sparkline charts visible
- [ ] Search bar at top
- [ ] Timeframe toggle (24h/7d)
- [ ] Footer with "CoinGecko" attribution

**7.3 Test Search**
- [ ] Type "bitcoin" in search
- [ ] Results filter instantly
- [ ] Only matching coins show

**7.4 Test Timeframe Toggle**
- [ ] Click "7d" button
- [ ] Cards update
- [ ] Percentage changes update
- [ ] Brief loading state

**7.5 Test Details Page**
- [ ] Click any coin card
- [ ] Details page loads
- [ ] Large coin image shows
- [ ] Price chart renders
- [ ] Timeframe toggle works
- [ ] "Back to Home" button works

**7.6 Check Console**
- [ ] Open browser DevTools (F12)
- [ ] Go to Console tab
- [ ] No red errors (warnings are OK)

---

## Step 8: Database Verification

**8.1 Check Supabase Data**
- [ ] Go to Supabase dashboard
- [ ] Click "Table Editor"
- [ ] Select `coins` table
- [ ] Should see 10 rows (Bitcoin, Ethereum, etc.)

**8.2 Check Prices Table**
- [ ] Select `prices` table
- [ ] Should see price data points
- [ ] Timestamps should be recent

**If tables are empty:**
- Wait 2 minutes
- Refresh homepage
- Check again

---

## Troubleshooting

### Issue: "Failed to fetch cryptocurrency data"

**Check:**
- [ ] `.env.local` exists
- [ ] Supabase URL is correct
- [ ] Supabase anon key is correct
- [ ] No extra spaces in values

**Fix:**
```bash
# Verify file
cat .env.local

# Restart server
# Press Ctrl+C
npm run dev
```

---

### Issue: "Missing Supabase environment variables"

**Fix:**
- [ ] Create `.env.local` in project root
- [ ] Add required variables
- [ ] Restart dev server

---

### Issue: Database errors

**Check:**
- [ ] Schema was run in SQL Editor
- [ ] Tables exist (check Table Editor)
- [ ] Supabase project is active

**Fix:**
Run schema again:
1. Open SQL Editor
2. Paste `supabase/schema.sql`
3. Click Run

---

### Issue: Port 3000 already in use

**Fix:**
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <process_id> /F

# Or use different port
npm run dev -- -p 3001
```

---

### Issue: Images not loading

**Check:**
- [ ] Internet connection active
- [ ] CoinGecko.com is accessible
- [ ] next.config.ts has image domains

**Verify next.config.ts:**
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

---

## Final Verification Checklist

### Core Functionality
- [ ] Home page loads
- [ ] 10 coins displayed
- [ ] Search works
- [ ] Timeframe toggle works
- [ ] Details page loads
- [ ] Charts render
- [ ] Back button works
- [ ] Footer shows attribution

### Data
- [ ] Prices are current
- [ ] Sparklines show data
- [ ] Full charts work
- [ ] Supabase has data
- [ ] Cache is working

### UI/UX
- [ ] Responsive on mobile
- [ ] No layout issues
- [ ] Colors are correct
- [ ] Fonts load properly
- [ ] Hover effects work

### Performance
- [ ] Page loads < 3 seconds
- [ ] No console errors
- [ ] Images load quickly
- [ ] Smooth interactions

---

## Success Criteria

✅ **You're ready if:**
- All checklist items above are checked
- No errors in browser console
- No errors in terminal
- You can navigate between pages
- Data updates when toggling timeframes
- Search filters results instantly

---

## Next Steps

1. ✅ **Read Documentation**
   - Check `README.md` for details
   - Review `FEATURES.md` for capabilities
   - See `ARCHITECTURE.md` for technical info

2. 🎨 **Customize**
   - Modify colors in `globals.css`
   - Adjust layouts in components
   - Change cache duration in `lib/db.ts`

3. 🚀 **Deploy**
   - Push to GitHub
   - Deploy to Vercel
   - Add production env vars

4. 📈 **Extend**
   - Add more coins
   - Implement favorites
   - Add price alerts
   - Create portfolios

---

## Support Resources

**Documentation:**
- `README.md` - Comprehensive guide
- `SETUP.md` - Detailed setup
- `QUICK_START.md` - Fast reference
- `FEATURES.md` - All features
- `ARCHITECTURE.md` - Technical details

**External:**
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [CoinGecko API Docs](https://www.coingecko.com/api/documentation)
- [Recharts Docs](https://recharts.org/)

---

## Completion Badge

```
╔══════════════════════════════════════╗
║   🎉 INSTALLATION COMPLETE! 🎉      ║
║                                      ║
║   Crypto Mini-Dashboard is ready    ║
║   to use. Happy coding!             ║
║                                      ║
║   ✅ All tests passed                ║
║   ✅ Database connected              ║
║   ✅ API configured                  ║
║   ✅ UI rendering                    ║
╚══════════════════════════════════════╝
```

---

**Congratulations!** 🎊 Your Crypto Mini-Dashboard is now running!


