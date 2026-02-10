# 🚀 QUICK START GUIDE

## What You Have

A complete Next.js Multi-Zone demo with 4 zones:
- **Home Zone** (port 3000) - Marketing & landing
- **Shop Zone** (port 3001) - Product catalog with cart
- **Account Zone** (port 3002) - User dashboard with cart display  
- **Support Zone** (port 3003) - Help center & FAQs

## Installation Steps

### 1. Extract & Navigate
```bash
cd apple-multizone
```

### 2. Install Dependencies
```bash
npm install
```

This will install dependencies for:
- Root monorepo
- All 4 zones (home, shop, account, support)
- Shared UI package

### 3. Start Development
```bash
npm run dev
```

This starts ALL zones simultaneously!

### 4. Open Browser

Visit: **http://localhost:3000**

The home zone will proxy requests to other zones:
- `/` → Home zone (3000)
- `/shop` → Shop zone (3001) 
- `/account` → Account zone (3002)
- `/support` → Support zone (3003)

## 🎯 Test the Demo

### Test 1: Navigation
1. Click "Shop" in navigation
2. Notice full page reload (hard navigation between zones)
3. Check footer - shows "Shop Zone (Port 3001)"

### Test 2: Cross-Zone State
1. Go to Shop zone
2. Click "Add to Cart" on any product
3. Navigate to Account zone
4. See your cart items persist! (via localStorage)

### Test 3: Independent Development
```bash
# Open 4 terminals

# Terminal 1 - Home zone only
cd apps/home && npm run dev

# Terminal 2 - Shop zone only  
cd apps/shop && npm run dev

# Terminal 3 - Account zone only
cd apps/account && npm run dev

# Terminal 4 - Support zone only
cd apps/support && npm run dev
```

## 📁 Project Structure

```
apple-multizone/
├── apps/
│   ├── home/        # Port 3000 - Main entry point
│   ├── shop/        # Port 3001 - basePath: /shop
│   ├── account/     # Port 3002 - basePath: /account
│   └── support/     # Port 3003 - basePath: /support
├── packages/
│   └── ui/          # Shared components
└── README.md        # Full documentation
```

## 🔑 Key Files to Examine

### 1. Zone Configuration
- `apps/home/next.config.js` - Rewrites to other zones
- `apps/shop/next.config.js` - basePath configuration

### 2. Cross-Zone Navigation
- `packages/ui/src/Navigation.tsx` - Uses `<a>` tags, not `<Link>`

### 3. State Management
- `apps/shop/app/page.tsx` - localStorage.setItem('cart')
- `apps/account/app/page.tsx` - localStorage.getItem('cart')

### 4. Shared Components
- `packages/ui/src/Button.tsx`
- `packages/ui/src/Navigation.tsx`
- `packages/ui/src/ProductCard.tsx`

## 🎓 What This Demonstrates

✅ **Multi-Zone Fundamentals**
- 4 independent Next.js apps
- HTTP-based routing via rewrites
- basePath and assetPrefix configuration

✅ **Routing Strategies**
- Path-based routing (/shop, /account, /support)
- Hard navigation between zones

✅ **Code Sharing**
- Turborepo monorepo setup
- Shared UI component library
- Workspace dependencies

✅ **State Management**
- localStorage for cross-zone persistence
- Cart data flows from Shop → Account

✅ **Real-World Patterns**
- E-commerce flow (browse → cart → checkout)
- Marketing + App separation
- Help center as separate zone

## 🚧 Common Issues

### Issue: "Cannot find module '@apple-multizone/ui'"
**Solution**: Run `npm install` in root directory

### Issue: Zones not loading
**Solution**: Make sure all 4 zones are running (ports 3000-3003)

### Issue: Rewrites not working
**Solution**: Check that destination URLs in home/next.config.js match running zones

### Issue: Styles not loading
**Solution**: Each zone needs tailwind.config.js with correct content paths

## 📚 Next Steps

### 1. Add Spring Cloud Gateway
Create a BFF layer in Java/Spring to route requests instead of Next.js rewrites

### 2. Add OAuth2 Authentication
Implement Token Handler Pattern for secure auth across zones

### 3. Deploy to Production
- Vercel: Deploy each zone separately
- AWS: Use CloudFront + S3/Lambda
- NGINX: Configure reverse proxy

### 4. Add More Zones
```bash
cd apps
mkdir new-zone
# Copy structure from existing zone
```

## 🎯 For Your Presentation

This demo covers all your research topics:

1. ✅ **Multi-Zone Fundamentals** - 4 working zones
2. ✅ **Shared Infrastructure** - Turborepo + shared UI
3. ✅ **The "Apple.com" Experience** - Real e-commerce flow
4. ✅ **Ready for Spring Cloud Gateway** - Easy to integrate

## 📖 Full Documentation

See `README.md` for:
- Complete architecture explanation
- Detailed configuration guides
- Production deployment strategies
- Troubleshooting tips
- Advanced patterns

## 💡 Pro Tips

1. Open DevTools Network tab to see cross-zone requests
2. Check localStorage in browser to see cart persistence
3. Compare footer on each zone to see which port is serving
4. Try building individual zones to see independence

---

**You're ready to go! Start with `npm install` then `npm run dev`** 🚀
