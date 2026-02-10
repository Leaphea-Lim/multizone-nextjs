# 🧪 Multi-Zone Testing & Demo Guide

## Project Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    apple-multizone Project                   │
│                  (Turborepo Monorepo)                        │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
         ┌──────▼──────┐            ┌──────▼──────┐
         │    apps/    │            │  packages/  │
         └─────────────┘            └─────────────┘
                │                           │
    ┌───────────┼───────────┐              │
    │           │           │              │
┌───▼───┐  ┌───▼───┐  ┌───▼───┐      ┌───▼───┐
│ home  │  │ shop  │  │account│  ... │  ui   │
│:3000  │  │:3001  │  │:3002  │      │shared │
└───────┘  └───────┘  └───────┘      └───────┘
```

## Zone Architecture

### Home Zone (Port 3000) - Main Entry Point
```
┌─────────────────────────────────────────────┐
│         HOME ZONE (localhost:3000)          │
│                                             │
│  Routes:                                    │
│  ✓ /              → Home page               │
│  ✓ /shop/*        → Rewrites to :3001      │
│  ✓ /account/*     → Rewrites to :3002      │
│  ✓ /support/*     → Rewrites to :3003      │
│                                             │
│  Config: next.config.js                     │
│  - async rewrites()                         │
│  - No basePath (serves root /)              │
└─────────────────────────────────────────────┘
```

### Shop Zone (Port 3001)
```
┌─────────────────────────────────────────────┐
│         SHOP ZONE (localhost:3001)          │
│                                             │
│  Routes:                                    │
│  ✓ /shop          → Product catalog         │
│  ✓ /shop/:id      → Product details         │
│                                             │
│  Config: next.config.js                     │
│  - basePath: '/shop'                        │
│  - assetPrefix: '/shop'                     │
│                                             │
│  Features:                                  │
│  - Product grid                             │
│  - Add to cart (localStorage)               │
│  - Product comparison table                 │
└─────────────────────────────────────────────┘
```

### Account Zone (Port 3002)
```
┌─────────────────────────────────────────────┐
│       ACCOUNT ZONE (localhost:3002)         │
│                                             │
│  Routes:                                    │
│  ✓ /account       → Dashboard               │
│  ✓ /account/cart  → Shopping cart           │
│                                             │
│  Config: next.config.js                     │
│  - basePath: '/account'                     │
│  - assetPrefix: '/account'                  │
│                                             │
│  Features:                                  │
│  - User profile                             │
│  - Cart display (reads localStorage)        │
│  - Order history                            │
│  - Checkout flow                            │
└─────────────────────────────────────────────┘
```

### Support Zone (Port 3003)
```
┌─────────────────────────────────────────────┐
│       SUPPORT ZONE (localhost:3003)         │
│                                             │
│  Routes:                                    │
│  ✓ /support       → Help center             │
│  ✓ /support/faq   → FAQ page                │
│                                             │
│  Config: next.config.js                     │
│  - basePath: '/support'                     │
│  - assetPrefix: '/support'                  │
│                                             │
│  Features:                                  │
│  - Search help articles                     │
│  - Popular topics                           │
│  - Contact options                          │
│  - FAQ accordion                            │
└─────────────────────────────────────────────┘
```

## Request Flow Diagram

```
User Request: http://localhost:3000/shop/products
                        │
                        ▼
┌───────────────────────────────────────────────────┐
│  Home Zone (:3000) - next.config.js rewrites()    │
└───────────────────────────────────────────────────┘
                        │
                        ▼
    Matches: source: '/shop/:path*'
             destination: 'http://localhost:3001/shop/:path*'
                        │
                        ▼
┌───────────────────────────────────────────────────┐
│  Shop Zone (:3001) - basePath: '/shop'            │
│  Handles: /shop/products                          │
└───────────────────────────────────────────────────┘
                        │
                        ▼
                  Renders page
```

## Testing Scenarios

### Scenario 1: Basic Navigation (Hard Navigation)

**Steps:**
1. Open http://localhost:3000
2. Open DevTools → Network tab
3. Click "Shop" in navigation
4. Observe:
   - ✅ Full page reload (document request)
   - ✅ URL changes to /shop
   - ✅ Footer shows "Shop Zone (Port 3001)"
   - ✅ Network shows new document load

**What This Tests:**
- Cross-zone navigation works
- Hard navigation (not client-side routing)
- basePath configuration
- Rewrite rules

### Scenario 2: Cross-Zone State Persistence

**Steps:**
1. Go to http://localhost:3000/shop
2. Click "Add to Cart" on iPhone 16 Pro
3. Alert shows: "✅ added to cart"
4. Navigate to http://localhost:3000/account
5. Observe:
   - ✅ Cart shows iPhone 16 Pro
   - ✅ Item timestamp displayed
   - ✅ Green banner: "Cross-Zone State Success!"

**What This Tests:**
- localStorage persistence
- State survives hard navigation
- Data flows between zones

**Check localStorage:**
```javascript
// In DevTools Console
localStorage.getItem('cart')
// Shows: [{"id":"1","name":"iPhone 16 Pro","timestamp":...}]
```

### Scenario 3: Independent Zone Development

**Terminal 1:**
```bash
cd apps/shop
npm run dev
```
- Shop zone runs on :3001
- Access directly: http://localhost:3001/shop

**Terminal 2:**
```bash
cd apps/account  
npm run dev
```
- Account zone runs on :3002
- Access directly: http://localhost:3002/account

**What This Tests:**
- Zones can run independently
- Direct access without main zone
- Development isolation

### Scenario 4: Shared Components

**Check Navigation component usage:**

```tsx
// Used in ALL zones
import { Navigation } from '@apple-multizone/ui';

// Same component, different zones
```

**Verify:**
1. Navigation bar appears on all zones
2. Styling is consistent
3. Changes to packages/ui/src/Navigation.tsx affect all zones

**What This Tests:**
- Monorepo package sharing
- Component reusability
- Consistent UI across zones

### Scenario 5: Asset Handling

**Check static assets:**

1. Inspect home zone JS bundle:
   - URL: `/_next/static/...`
   
2. Inspect shop zone JS bundle:
   - URL: `/shop/_next/static/...`

3. Inspect account zone JS bundle:
   - URL: `/account/_next/static/...`

**What This Tests:**
- assetPrefix configuration
- No asset conflicts
- Zone isolation

## Manual Testing Checklist

### ✅ Navigation Tests
- [ ] Home → Shop navigation works
- [ ] Home → Account navigation works
- [ ] Home → Support navigation works
- [ ] Shop → Account navigation works
- [ ] All navigation shows page reload
- [ ] Footer updates to show correct zone/port

### ✅ State Management Tests
- [ ] Add item to cart in Shop zone
- [ ] Navigate to Account zone
- [ ] Cart item appears in Account zone
- [ ] Cart count updates correctly
- [ ] Clear cart works
- [ ] Checkout flow works

### ✅ UI Consistency Tests
- [ ] Navigation bar same on all zones
- [ ] Footer shows correct zone info
- [ ] Tailwind styles work on all zones
- [ ] Buttons look consistent
- [ ] Responsive design works

### ✅ Configuration Tests
- [ ] Home zone rewrites work
- [ ] basePath works for Shop
- [ ] basePath works for Account
- [ ] basePath works for Support
- [ ] assetPrefix prevents conflicts

### ✅ Development Experience Tests
- [ ] Can start all zones with `npm run dev`
- [ ] Can start individual zones
- [ ] Hot reload works in each zone
- [ ] TypeScript errors show correctly
- [ ] Shared components auto-update

## Performance Testing

### Build Time Test

```bash
# Time individual zone builds
time npm run build --workspace=home
time npm run build --workspace=shop
time npm run build --workspace=account
time npm run build --workspace=support

# Compare to hypothetical monolith
# Monolith: ~3-5 minutes
# Each zone: ~30-60 seconds
```

### Bundle Size Analysis

```bash
# Build production bundles
npm run build

# Check bundle sizes
cd apps/home/.next && du -sh *
cd apps/shop/.next && du -sh *
cd apps/account/.next && du-sh *
```

**Expected:**
- Each zone has smaller bundles than monolith
- Shared code appears in each zone (trade-off)

## Browser Testing

### Desktop Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Testing
- [ ] Chrome Mobile
- [ ] Safari iOS
- [ ] Responsive layouts work
- [ ] Touch navigation works

## DevTools Debugging

### Network Tab Analysis

**What to look for:**
1. Hard navigation shows full document reload
2. Each zone loads its own JS bundles
3. Asset URLs include basePath prefix
4. No 404s on static assets

### Console Checks

**No errors should appear for:**
- Module resolution
- Asset loading
- Navigation
- State updates

### Application Tab

**localStorage:**
```javascript
{
  "cart": "[{...}]"  // Cart data
}
```

**Cookies:**
- Check for any auth cookies (if implemented)

## Edge Cases to Test

### 1. Direct Zone Access
```bash
# Access zones directly (without home zone)
http://localhost:3001/shop        # Should work
http://localhost:3002/account     # Should work  
http://localhost:3003/support     # Should work
```

### 2. Refresh in Zone
```bash
# Navigate to shop, then refresh
http://localhost:3000/shop
# Press F5
# Should still show shop zone
```

### 3. Empty Cart Flow
```bash
# Go to account without adding items
# Should show "Your cart is empty" message
```

### 4. Multiple Items in Cart
```bash
# Add 3-4 products in shop
# Navigate to account
# All items should appear
```

### 5. Clear Cart Then Navigate
```bash
# Add items, go to account
# Click "Clear Cart"
# Navigate back to shop
# Add new items
# Return to account
# Only new items should appear
```

## Common Issues & Solutions

### Issue: 404 on /shop route

**Cause:** Shop zone not running or rewrite not configured

**Debug:**
```bash
# Check shop zone is running
lsof -i :3001

# Check home zone rewrites
cat apps/home/next.config.js
```

**Fix:** Start shop zone and verify rewrites

### Issue: Styles not loading

**Cause:** Tailwind config not including packages

**Debug:**
```javascript
// Check tailwind.config.js content array
content: [
  './app/**/*.{js,ts,jsx,tsx,mdx}',
  '../../packages/ui/src/**/*.{js,ts,jsx,tsx}' // This line needed!
]
```

**Fix:** Add packages path to content

### Issue: Can't import shared components

**Cause:** Dependencies not installed

**Debug:**
```bash
# Check if ui package exists
ls packages/ui/

# Check node_modules
ls node_modules/@apple-multizone/
```

**Fix:** Run `npm install` in root

### Issue: Cart not persisting

**Cause:** localStorage being cleared or different domains

**Debug:**
```javascript
// In DevTools console
localStorage.getItem('cart')
```

**Fix:** Ensure same domain (localhost:3000 for all)

## Presentation Demo Script

### Introduction (2 min)
1. Show project structure
2. Explain 4 zones
3. Point out Turborepo setup

### Live Demo (5 min)

**Act 1: Navigation**
1. Start on home page
2. Click through all zones
3. Show footer updating
4. Point out full page reloads

**Act 2: State Management**
1. Open DevTools Application tab
2. Go to shop zone
3. Add 2 products to cart
4. Show localStorage updating
5. Navigate to account
6. Show cart persistence

**Act 3: Independent Development**
1. Open 2 terminals
2. Start shop zone only
3. Access directly at :3001/shop
4. Show it works standalone

### Architecture Explanation (3 min)
1. Show next.config.js rewrites
2. Explain basePath configuration
3. Show shared UI components
4. Discuss trade-offs

### Q&A Preparation

**Q: Why not use Module Federation?**
A: Multi-Zone is simpler, better for route-based separation, and works great with App Router

**Q: How to handle authentication?**
A: Use OAuth2 with cookies, configure allowedOrigins in next.config.js

**Q: Production deployment?**
A: Each zone deployed separately to Vercel/AWS, use CloudFront for routing

**Q: Performance impact?**
A: Some code duplication, but faster builds and better scalability per zone

## Success Criteria

✅ All 4 zones start successfully
✅ Navigation between zones works
✅ Cart state persists across zones
✅ Shared components render consistently
✅ No console errors
✅ Build process works for all zones
✅ Direct zone access works
✅ Responsive design works

## Next Steps for Your Project

1. **Add Spring Cloud Gateway**
   - Replace Next.js rewrites with Spring gateway
   - Implement BFF pattern
   - Add OAuth2 security

2. **Add Real Backend**
   - Replace localStorage with API calls
   - Add database for cart/orders
   - Implement real authentication

3. **Enhanced Features**
   - Add search functionality
   - Implement real checkout
   - Add payment integration
   - Create admin panel

4. **Deploy to Production**
   - Set up CI/CD per zone
   - Configure CDN
   - Add monitoring
   - Set up error tracking

---

**You're Ready to Demo! 🎉**

Remember:
- Keep it simple
- Show the value of independence
- Highlight team autonomy
- Demonstrate state management
- Explain when to use Multi-Zone
