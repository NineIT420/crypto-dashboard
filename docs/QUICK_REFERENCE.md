# 🚀 Quick Reference Card

## 📁 File Locations

### **Main Files**
- `README.md` - Main project documentation
- `package.json` - Dependencies and scripts
- `next.config.ts` - Next.js configuration

### **Documentation**
- `docs/README.md` - Documentation index
- `docs/setup/` - Installation guides
- `docs/features/` - Feature documentation  
- `docs/design/` - Visual design docs
- `docs/technical/` - Technical architecture

### **Source Code**
- `src/app/` - Next.js pages and API routes
- `src/components/` - React components
- `src/lib/` - Utility functions
- `src/types/` - TypeScript definitions

### **Tests**
- `__tests__/` - Test files
- `jest.config.js` - Jest configuration

## 🎯 Common Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server

# Testing
npm test               # Run tests
npm run test:watch     # Run tests in watch mode

# Linting
npm run lint           # Run ESLint
```

## 🔧 Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment:**
   ```bash
   # Copy .env.local.example to .env.local
   # Add your Supabase credentials
   ```

3. **Run the project:**
   ```bash
   npm run dev
   ```

4. **Open browser:**
   ```
   http://localhost:3000
   ```

## 📚 Key Documentation

| Need | File | Description |
|------|------|-------------|
| **Get Started** | `docs/setup/QUICK_START.md` | 5-minute setup |
| **Full Setup** | `docs/setup/SETUP.md` | Complete installation |
| **Features** | `docs/features/FEATURES.md` | What it does |
| **Design** | `docs/design/VIVID_IMPROVEMENTS.md` | Visual enhancements |
| **Architecture** | `docs/technical/ARCHITECTURE.md` | How it works |
| **Tests** | `docs/setup/TEST_SETUP.md` | Running tests |

## 🎨 Visual Features

- ✨ **Animated gradients** (5 colors)
- 💎 **Glassmorphism effects**
- 🌈 **Rainbow borders**
- ☁️ **Floating orbs**
- 🎯 **Interactive hover states**
- 📊 **Enhanced charts with zoom**
- 💫 **60fps animations**

## 🔧 Technical Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript 5
- **Database:** Supabase (PostgreSQL)
- **Styling:** Tailwind CSS 4
- **Charts:** Recharts
- **API:** CoinGecko REST API
- **Testing:** Jest + Testing Library

## 📊 Project Stats

- **Files:** 50+ source files
- **Documentation:** 15+ markdown files
- **Components:** 8 React components
- **API Routes:** 2 endpoints
- **Tests:** 3 test cases
- **Animations:** 15+ CSS animations
- **Performance:** 60fps smooth

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Port 3000 in use** | `npm run dev -- --port 3001` |
| **Supabase errors** | Check `.env.local` credentials |
| **API rate limits** | Add CoinGecko API key |
| **Tests failing** | Run `npm install` first |
| **Build errors** | Check TypeScript types |

## 📞 Support

1. Check `docs/setup/` for setup issues
2. Review `docs/technical/` for architecture questions
3. See `docs/features/` for functionality details
4. Check browser console for errors

---

**Last Updated:** $(date)  
**Version:** 1.0.0
