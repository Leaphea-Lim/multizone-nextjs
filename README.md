# 🍎 Apple Multi-Zone Demo

A comprehensive demonstration of **Next.js Multi-Zone Architecture** inspired by Apple.com's structure.

## 📋 Project Overview

This project showcases a production-ready multi-zone setup with:

- ✅ **4 Independent Next.js Applications** (Zones)
- ✅ **Turborepo Monorepo** for shared code management
- ✅ **Cross-Zone State Management** (localStorage for cart)
- ✅ **Shared UI Component Library**
- ✅ **Real-world E-commerce Flow**
- ✅ **Professional Design System**

## 🏗️ Architecture

```
apple-multizone/
├── apps/
│   ├── home/        # Marketing zone (localhost:3000)
│   ├── shop/        # Product catalog (localhost:3001)
│   ├── account/     # User dashboard (localhost:3002)
│   └── support/     # Help center (localhost:3003)
└── packages/
    └── ui/          # Shared components (Button, Navigation, etc.)
```

### Zone Breakdown

| Zone | Port | Base Path | Purpose |
|------|------|-----------|---------|
| **Home** | 3000 | `/` | Marketing, landing pages, hero sections |
| **Shop** | 3001 | `/shop` | Product catalog, cart management |
| **Account** | 3002 | `/account` | User dashboard, orders, profile |
| **Support** | 3003 | `/support` | Help center, FAQs, contact |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Installation

```bash
# 1. Navigate to project directory
cd apple-multizone

# 2. Install all dependencies
npm install

# 3. Start all zones in development mode
npm run dev
```

This will start all 4 zones simultaneously:
- Home: http://localhost:3000
- Shop: http://localhost:3000/shop (proxied to 3001)
- Account: http://localhost:3000/account (proxied to 3002)
- Support: http://localhost:3000/support (proxied to 3003)

### Individual Zone Commands

```bash
# Start only one zone
cd apps/home && npm run dev      # Port 3000
cd apps/shop && npm run dev      # Port 3001
cd apps/account && npm run dev   # Port 3002
cd apps/support && npm run dev   # Port 3003
```

## 🎯 Key Features Demonstrated

### 1. **Multi-Zone Routing**

The Home zone (port 3000) acts as the main entry point and rewrites requests to other zones:

```javascript
// apps/home/next.config.js
async rewrites() {
  return [
    {
      source: '/shop',
      destination: 'http://localhost:3001/shop'
    },
    {
      source: '/shop/:path*',
      destination: 'http://localhost:3001/shop/:path*'
    },
    // ... similar for /account and /support
  ];
}
```

### 2. **basePath & assetPrefix Configuration**

Each secondary zone uses basePath to work under a route prefix:

```javascript
// apps/shop/next.config.js
const nextConfig = {
  basePath: '/shop',
  assetPrefix: '/shop',
};
```

### 3. **Cross-Zone State Management**

Cart items added in the **Shop Zone** persist to the **Account Zone** using localStorage:

```javascript
// In Shop Zone - Adding to cart
const currentCart = JSON.parse(localStorage.getItem('cart') || '[]');
currentCart.push({ id, name, timestamp: Date.now() });
localStorage.setItem('cart', JSON.stringify(currentCart));

// In Account Zone - Reading cart
const savedCart = localStorage.getItem('cart');
if (savedCart) {
  setCartItems(JSON.parse(savedCart));
}
```

### 4. **Shared UI Components**

All zones use shared components from `@apple-multizone/ui`:

```typescript
import { Button, Navigation, ProductCard } from '@apple-multizone/ui';
```

Components include:
- `Button` - Reusable button with variants (primary, secondary, outline)
- `Navigation` - Global navigation bar across all zones
- `ProductCard` - Product display card with "Add to Cart" functionality

### 5. **Cross-Zone Navigation**

Uses standard `<a>` tags (not Next.js `<Link>`) for cross-zone navigation:

```jsx
// ❌ DON'T USE Next.js Link for cross-zone
<Link href="/shop">Shop</Link>

// ✅ USE standard anchor tag
<a href="/shop">Shop</a>
```

This triggers a **hard navigation** (full page reload) which is necessary when crossing zone boundaries.

## 📁 Project Structure Details

```
apple-multizone/
│
├── apps/
│   ├── home/                    # Home Zone (Port 3000)
│   │   ├── app/
│   │   │   ├── layout.tsx      # Root layout with Navigation
│   │   │   ├── page.tsx        # Landing page with hero
│   │   │   └── globals.css     # Tailwind imports
│   │   ├── next.config.js      # Rewrites to other zones
│   │   ├── tailwind.config.js
│   │   └── package.json
│   │
│   ├── shop/                    # Shop Zone (Port 3001)
│   │   ├── app/
│   │   │   └── page.tsx        # Product catalog
│   │   ├── next.config.js      # basePath: /shop
│   │   └── package.json
│   │
│   ├── account/                 # Account Zone (Port 3002)
│   │   ├── app/
│   │   │   └── page.tsx        # Dashboard & cart
│   │   ├── next.config.js      # basePath: /account
│   │   └── package.json
│   │
│   └── support/                 # Support Zone (Port 3003)
│       ├── app/
│       │   └── page.tsx        # Help center
│       ├── next.config.js      # basePath: /support
│       └── package.json
│
├── packages/
│   └── ui/                      # Shared UI Library
│       ├── src/
│       │   ├── Button.tsx
│       │   ├── Navigation.tsx
│       │   ├── ProductCard.tsx
│       │   └── index.tsx
│       └── package.json
│
├── package.json                 # Root monorepo config
├── turbo.json                   # Turborepo pipeline
└── README.md
```

## 🔧 Configuration Files Explained

### Root `package.json`

```json
{
  "workspaces": ["apps/*", "packages/*"],
  "scripts": {
    "dev": "turbo run dev --parallel"
  }
}
```

Defines workspaces and uses Turborepo to run all zones in parallel.

### `turbo.json`

```json
{
  "pipeline": {
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

Configures Turborepo to run dev servers without caching.

## 🎨 UI Component Library

### Button Component

```tsx
import { Button } from '@apple-multizone/ui';

<Button variant="primary">Buy Now</Button>
<Button variant="secondary">Learn More</Button>
<Button variant="outline">Contact Us</Button>
```

### Navigation Component

Automatically renders navigation across all zones:

```tsx
import { Navigation } from '@apple-multizone/ui';

// In layout.tsx
<Navigation />
```

### ProductCard Component

```tsx
import { ProductCard } from '@apple-multizone/ui';

<ProductCard
  id="1"
  name="iPhone 16 Pro"
  price={999}
  image="📱"
  description="Titanium design"
  onAddToCart={() => addToCart()}
/>
```

## 🧪 Testing the Multi-Zone Setup

### Test 1: Cross-Zone Navigation

1. Start on Home zone (http://localhost:3000)
2. Click "Shop" in navigation
3. **Expected**: Full page reload, URL changes to /shop
4. **Observe**: Different zone footer "Shop Zone (Port 3001)"

### Test 2: Cross-Zone State

1. Go to Shop zone (/shop)
2. Click "Add to Cart" on any product
3. Navigate to Account zone (/account)
4. **Expected**: Cart items from Shop appear in Account zone
5. **Observe**: localStorage persistence message

### Test 3: Independent Builds

```bash
# Build only Shop zone
cd apps/shop && npm run build

# Other zones remain unaffected
```

## 📚 Multi-Zone Concepts Demonstrated

### 1. **Zone Independence**

Each zone is a complete Next.js app:
- Own `package.json` and dependencies
- Independent build process
- Separate deployment capability
- Isolated routing

### 2. **HTTP-Level Routing**

Zones are connected via HTTP rewrites, not application code:
```
Request /shop → Rewrite → http://localhost:3001/shop
```

### 3. **No Special API**

Multi-Zones use standard Next.js features:
- `basePath` for route prefixing
- `assetPrefix` for static file management
- `rewrites()` for routing
- Standard `<a>` tags for navigation

### 4. **Shared Code Strategy**

Uses Turborepo monorepo pattern:
- Shared components in `packages/ui`
- Each zone imports: `@apple-multizone/ui`
- Single source of truth for UI

### 5. **State Management**

Cross-zone state via browser APIs:
- `localStorage` for cart data
- Cookies for authentication (in production)
- External database for critical state

## 🚧 Limitations & Solutions

### Limitation 1: Code Duplication

**Problem**: React loaded separately in each zone

**Solution**: 
- Use monorepo packages for shared code
- Consider Module Federation for runtime sharing (advanced)

### Limitation 2: Hard Navigation

**Problem**: Full page reload between zones

**Solutions**:
- Use Vercel's `@vercel/microfrontends` package
- Accept it as a trade-off for simplicity
- Optimize with proper caching

### Limitation 3: State Management

**Problem**: No automatic state sharing

**Solutions**:
- localStorage/sessionStorage for client state
- Cookies for session data
- External state store (Redis) for server state
- Centralized API for critical data

## 🔐 Production Considerations

### Authentication

```javascript
// Use OAuth2 with Token Handler Pattern
// Configure in next.config.js
experimental: {
  serverActions: {
    allowedOrigins: ['myapp.com', '*.myapp.com']
  }
}
```

### Deployment

**Vercel**:
```bash
# Deploy each zone separately
cd apps/home && vercel
cd apps/shop && vercel
cd apps/account && vercel
cd apps/support && vercel
```

**AWS**:
- Use CloudFront for routing
- Each zone → separate S3/Lambda deployment
- Configure behaviors by path

**NGINX**:
```nginx
location /shop {
    proxy_pass http://shop-zone:3001;
}
```

## 📊 Performance Tips

1. **Enable caching** per zone
2. **Use CDN** with zone-specific rules
3. **Lazy load** components
4. **Optimize images** with Next.js Image
5. **Monitor** each zone independently

## 🎓 Learning Resources

This demo covers:
- ✅ Multi-Zone architecture fundamentals
- ✅ Routing strategies (path-based)
- ✅ Zone separation best practices
- ✅ Cross-zone navigation
- ✅ State management across zones
- ✅ Shared code with Turborepo
- ✅ Real-world e-commerce flow

## 🔗 Next Steps

### Add Spring Cloud Gateway

Create a BFF (Backend for Frontend) layer:

```java
@Bean
public RouteLocator routes(RouteLocatorBuilder builder) {
    return builder.routes()
        .route("home", r -> r.path("/")
            .uri("http://localhost:3000"))
        .route("shop", r -> r.path("/shop/**")
            .uri("http://localhost:3001"))
        .route("account", r -> r.path("/account/**")
            .filters(f -> f.addRequestHeader("X-Auth-Token", "..."))
            .uri("http://localhost:3002"))
        .build();
}
```

### Add OAuth2 Security

Implement Token Handler Pattern for secure authentication across zones.

## 📝 Summary

This demo showcases:

- **4 independent Next.js zones** working as a unified application
- **Turborepo monorepo** for code sharing
- **Cross-zone state** via localStorage
- **Real-world e-commerce** user flows
- **Production-ready patterns** and configurations

Perfect foundation for your "Apple.com" UI project with Spring Cloud Gateway integration!

## 🐛 Troubleshooting

### Zones not loading?

```bash
# Check if all ports are free
lsof -i :3000
lsof -i :3001
lsof -i :3002
lsof -i :3003

# Restart all zones
npm run dev
```

### Rewrites not working?

- Ensure all zones are running
- Check `next.config.js` rewrite rules
- Verify basePath configuration

### Shared components not found?

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

## 📧 Contact

For questions about this demo, refer to the Next.js Multi-Zone documentation:
https://nextjs.org/docs/app/guides/multi-zones

---

**Happy Multi-Zoning! 🚀**
