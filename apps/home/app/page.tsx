'use client';

import { Button } from '@apple-multizone/ui';
import Image from 'next/image';

export default function HomePage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-gray-50 to-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-6xl font-bold mb-6">
            iPhone 17 Pro max
          </h1>
          <p className="text-2xl text-gray-600 mb-8">
            Titanium. So strong. So light. So Pro.
          </p>
          <div className="flex justify-center gap-4">
            <a href="/shop">
              <Button variant="primary">Buy Now</Button>
            </a>
            <Button variant="outline">Learn More</Button>
          </div>
          
          {/* Product Visual */}
          <div className="mt-12 ">
            <Image
              src="/iPhone-17-Pro-Max.jpg"
              alt="iPhone 17 Pro max"
              width={800}
              height={600}
              className="mx-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why you'll love it
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center">
              <div className="text-6xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold mb-2">A17 Pro Chip</h3>
              <p className="text-gray-600">
                The most powerful chip in a smartphone. Ever.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center">
              <div className="text-6xl mb-4">📸</div>
              <h3 className="text-xl font-semibold mb-2">Pro Camera System</h3>
              <p className="text-gray-600">
                48MP Main camera. Take stunning photos in any light.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center">
              <div className="text-6xl mb-4">🔋</div>
              <h3 className="text-xl font-semibold mb-2">All-Day Battery</h3>
              <p className="text-gray-600">
                Up to 29 hours of video playback.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Zone Demo Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Explore Our Multi-Zone Architecture
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Zone Cards */}
            <ZoneCard
              emoji="🏠"
              title="Home Zone"
              port="3000"
              description="Marketing & landing pages"
              path="/"
              current
            />
            
            <ZoneCard
              emoji="🛍️"
              title="Shop Zone"
              port="3001"
              description="Product catalog & shopping"
              path="/shop"
            />
            
            <ZoneCard
              emoji="👤"
              title="Account Zone"
              port="3002"
              description="User dashboard & orders"
              path="/account"
            />
            
            <ZoneCard
              emoji="💬"
              title="Support Zone"
              port="3003"
              description="Help center & docs"
              path="/support"
            />
          </div>

          <div className="mt-12 p-6 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">🎯 Multi-Zone Architecture Demo</h3>
            <p className="text-gray-700 mb-4">
              This application demonstrates Next.js Multi-Zone architecture. Each zone is an independent Next.js app running on different ports, unified under a single domain through HTTP rewrites.
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>✅ Independent development & deployment per zone</li>
              <li>✅ Shared UI components via Turborepo monorepo</li>
              <li>✅ Seamless navigation across zones</li>
              <li>✅ Global state management (cart, auth)</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

interface ZoneCardProps {
  emoji: string;
  title: string;
  port: string;
  description: string;
  path: string;
  current?: boolean;
}

function ZoneCard({ emoji, title, port, description, path, current }: ZoneCardProps) {
  return (
    <a href={path} className="block">
      <div className={`p-6 rounded-lg border-2 transition-all hover:shadow-lg ${
        current 
          ? 'border-blue-500 bg-blue-50' 
          : 'border-gray-200 bg-white hover:border-blue-300'
      }`}>
        <div className="text-4xl mb-3">{emoji}</div>
        <h3 className="font-semibold text-lg mb-1">{title}</h3>
        <p className="text-sm text-gray-500 mb-2">Port {port}</p>
        <p className="text-sm text-gray-600">{description}</p>
        {current && (
          <div className="mt-3 text-xs font-medium text-blue-600">
            ← You are here
          </div>
        )}
      </div>
    </a>
  );
}
