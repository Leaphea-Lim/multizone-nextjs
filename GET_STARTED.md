# 🎯 GET STARTED IN 5 MINUTES

## What You're Getting

A complete, working Next.js Multi-Zone application with:

✅ 4 fully functional zones (Home, Shop, Account, Support)
✅ Shared UI components library
✅ Cross-zone state management (cart persistence)
✅ Turborepo monorepo setup
✅ Production-ready architecture
✅ Complete documentation

## Step 1: Extract the Project

```bash
# Extract the tar.gz file
tar -xzf apple-multizone-demo.tar.gz

# Navigate into the project
cd apple-multizone
```

You should see:
```
apple-multizone/
├── apps/              # 4 Next.js zones
├── packages/          # Shared UI library
├── README.md          # Full documentation
├── QUICKSTART.md      # Quick reference
├── TESTING_GUIDE.md   # Testing scenarios
├── package.json       # Root config
└── turbo.json         # Turborepo config
```

## Step 2: Install Dependencies

```bash
# Install everything (takes 1-2 minutes)
npm install
```

This installs dependencies for:
- Root monorepo
- Home zone
- Shop zone  
- Account zone
- Support zone
- UI package

## Step 3: Start Development Servers

```bash
# Start all 4 zones at once
npm run dev
```

You'll see:
```
• home:dev: ready started server on 0.0.0.0:3000
• shop:dev: ready started server on 0.0.0.0:3001
• account:dev: ready started server on 0.0.0.0:3002
• support:dev: ready started server on 0.0.0.0:3003
```

## Step 4: Open in Browser

Open: **http://localhost:3000**

You're now running a Multi-Zone application! 🎉

## 🧪 Quick Test

### Test 1: Navigation
1. Click "Shop" in the navigation bar
2. Notice the page reloads (hard navigation)
3. Check the footer - it says "Shop Zone (Port 3001)"
4. ✅ **Cross-zone navigation works!**

### Test 2: State Persistence  
1. In the Shop zone, click "Add to Cart" on any product
2. You'll see an alert confirming the item was added
3. Click "Account" in navigation
4. ✅ **Your cart item appears in the Account zone!**

This demonstrates cross-zone state management using localStorage.

### Test 3: Shared Components
1. Notice the navigation bar is the same on all zones
2. Buttons look consistent everywhere
3. ✅ **Shared UI library works!**

## 📁 What's Inside

### apps/home (Port 3000)
- **Purpose**: Marketing site, landing pages
- **Routes**: `/` (homepage)
- **Features**: Hero section, product highlights, zone selector
- **Special**: Acts as main entry point, rewrites to other zones

### apps/shop (Port 3001)
- **Purpose**: Product catalog and shopping
- **Routes**: `/shop` (all products)
- **Features**: Product grid, add to cart, comparison table
- **Special**: Saves cart to localStorage

### apps/account (Port 3002)  
- **Purpose**: User dashboard
- **Routes**: `/account` (dashboard)
- **Features**: Cart display, order history, profile
- **Special**: Reads cart from localStorage (cross-zone state!)

### apps/support (Port 3003)
- **Purpose**: Help center
- **Routes**: `/support` (help center)
- **Features**: Search, FAQ, contact options
- **Special**: Completely independent from other zones

### packages/ui
- **Purpose**: Shared component library
- **Exports**: Button, Navigation, ProductCard
- **Used by**: All 4 zones import from `@apple-multizone/ui`

## 🎓 Key Concepts in Action

### 1. Multi-Zone Routing

The home zone (3000) uses **rewrites** to route to other zones:

```javascript
// apps/home/next.config.js
async rewrites() {
  return [
    {
      source: '/shop/:path*',
      destination: 'http://localhost:3001/shop/:path*'
    }
  ];
}
```

### 2. basePath Configuration

Each secondary zone uses basePath:

```javascript
// apps/shop/next.config.js
module.exports = {
  basePath: '/shop',
  assetPrefix: '/shop'
};
```

### 3. Cross-Zone Navigation

Uses standard `<a>` tags (NOT Next.js Link):

```jsx
// Causes hard navigation between zones
<a href="/shop">Shop</a>
```

### 4. State Management

```javascript
// In Shop zone - save cart
localStorage.setItem('cart', JSON.stringify(items));

// In Account zone - load cart
const items = JSON.parse(localStorage.getItem('cart'));
```

## 🚀 Development Workflow

### Run All Zones
```bash
npm run dev
```

### Run Individual Zone
```bash
cd apps/shop
npm run dev
# Runs only shop zone on :3001
```

### Build for Production
```bash
npm run build
```

### Access Zones Directly
```bash
# Without going through home zone
http://localhost:3001/shop      # Direct shop access
http://localhost:3002/account   # Direct account access
http://localhost:3003/support   # Direct support access
```

## 📖 Documentation Files

1. **README.md** - Complete documentation
   - Full architecture explanation
   - Configuration details
   - Production deployment guides
   - Troubleshooting

2. **QUICKSTART.md** - Quick reference
   - Installation steps
   - Common commands
   - Quick tips

3. **TESTING_GUIDE.md** - Testing scenarios
   - Manual test checklist
   - Demo script for presentations
   - Edge cases
   - Debugging tips

## 🎯 For Your Presentation

This demo perfectly illustrates your research topics:

✅ **Multi-Zone Fundamentals**
- Shows 4 independent zones working together
- Demonstrates HTTP-based routing
- Shows basePath configuration

✅ **Shared Infrastructure**  
- Turborepo monorepo in action
- Shared UI component library
- Coordinated builds

✅ **The "Apple.com" Experience**
- Real e-commerce flow
- Professional design
- Cross-zone navigation
- State persistence

✅ **Ready for Spring Cloud Gateway**
- Easy to replace Next.js rewrites with Spring gateway
- Clear zone boundaries
- HTTP-based communication

## 🔧 Customization Ideas

### Add a New Zone
```bash
cd apps
mkdir new-zone
# Copy structure from existing zone
cp -r shop new-zone
# Update package.json and next.config.js
```

### Modify Shared Components
```bash
# Edit shared button
code packages/ui/src/Button.tsx
# Changes apply to all zones automatically
```

### Add New Products
```javascript
// apps/shop/app/page.tsx
const products = [
  {
    id: '7',
    name: 'New Product',
    price: 1299,
    // ...
  }
];
```

## 🐛 Troubleshooting

### "Cannot find module '@apple-multizone/ui'"
```bash
# Solution: Install dependencies
npm install
```

### "EADDRINUSE: address already in use"
```bash
# Solution: Kill process on port
lsof -ti:3000 | xargs kill
# Then restart
npm run dev
```

### Rewrites not working
```bash
# Solution: Make sure all zones are running
# Check: ports 3000, 3001, 3002, 3003
lsof -i :3000
lsof -i :3001
lsof -i :3002
lsof -i :3003
```

### Styles not loading
```bash
# Solution: Check Tailwind config includes packages
# Should have:
content: [
  './app/**/*.{js,ts,jsx,tsx}',
  '../../packages/ui/src/**/*.{js,ts,jsx,tsx}'
]
```

## 📊 Project Stats

- **Total Lines of Code**: ~2,000
- **Number of Zones**: 4
- **Shared Components**: 3 (Button, Navigation, ProductCard)
- **Technologies**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Build Tool**: Turborepo
- **Package Manager**: npm

## 🎉 What Makes This Special

✅ **Production-Ready**: Not a toy example, real architecture
✅ **Best Practices**: Follows Next.js and Turborepo conventions  
✅ **Complete Flow**: From browsing to cart to checkout simulation
✅ **Well Documented**: Every file has clear purpose
✅ **Extensible**: Easy to add more zones or features
✅ **Educational**: Perfect for learning Multi-Zone concepts

## 🌟 Next Steps

1. **Run the demo**: `npm install && npm run dev`
2. **Test all scenarios**: Follow TESTING_GUIDE.md
3. **Study the code**: Check next.config.js files
4. **Prepare presentation**: Use demo script
5. **Add Spring Gateway**: Replace rewrites with Java/Spring
6. **Deploy**: Follow README.md deployment section

## 💡 Pro Tips

1. Keep DevTools Network tab open to see cross-zone requests
2. Use localStorage panel to watch cart persistence
3. Try refreshing while in different zones
4. Access zones directly to see independence
5. Modify shared components to see instant updates

---

## Ready to Start? 

```bash
cd apple-multizone
npm install
npm run dev
```

Then open **http://localhost:3000**

**Happy Multi-Zoning! 🚀**
