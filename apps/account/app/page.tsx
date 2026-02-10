'use client';

import { Button } from '@apple-multizone/ui';
import { useEffect, useState } from 'react';

interface CartItem {
  id: string;
  name: string;
  timestamp: number;
}

export default function AccountPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load cart from localStorage (cross-zone state)
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  const clearCart = () => {
    localStorage.removeItem('cart');
    setCartItems([]);
    alert('🗑️ Cart cleared!');
  };

  const checkout = () => {
    if (cartItems.length === 0) {
      alert('⚠️ Your cart is empty!');
      return;
    }
    alert(`🎉 Checkout successful!\n\nOrdered ${cartItems.length} items.\n\nThis is a demo - no real purchase was made.`);
    clearCart();
  };

  if (!mounted) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">My Account</h1>
          <p className="text-xl text-gray-600">
            Welcome back! Manage your orders and profile.
          </p>
        </div>
      </section>

      {/* Zone Info Banner */}
      <section className="bg-purple-50 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>
            <div>
              <p className="font-semibold">Account Zone - Independent Next.js App</p>
              <p className="text-sm text-gray-600">
                Running on port 3002 | basePath: /account
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-center mb-6">
                <div className="text-6xl mb-3">👨‍💻</div>
                <h2 className="text-xl font-semibold">Demo User</h2>
                <p className="text-gray-600 text-sm">demo@apple.com</p>
              </div>
              
              <nav className="space-y-2">
                <button className="w-full text-left px-4 py-3 bg-blue-50 text-blue-700 rounded-lg font-medium">
                  🛒 My Cart
                </button>
                <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg">
                  📦 Orders
                </button>
                <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg">
                  ⚙️ Settings
                </button>
                <button className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg">
                  🔐 Security
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Cart Section */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Shopping Cart</h2>
                {cartItems.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Clear Cart
                  </button>
                )}
              </div>

              {/* Cross-Zone State Demo */}
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 mb-6">
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <span>✅</span>
                  Cross-Zone State Success!
                </h3>
                <p className="text-sm text-gray-700">
                  Items you added in the <strong>Shop Zone</strong> (port 3001) are now visible in the{' '}
                  <strong>Account Zone</strong> (port 3002) via localStorage persistence.
                </p>
              </div>

              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛒</div>
                  <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
                  <p className="text-gray-600 mb-6">
                    Add some products from the Shop zone!
                  </p>
                  <a href="/shop">
                    <Button variant="primary">Browse Products</Button>
                  </a>
                </div>
              ) : (
                <div>
                  <div className="space-y-4 mb-6">
                    {cartItems.map((item, index) => (
                      <div
                        key={`${item.id}-${index}`}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <h4 className="font-semibold">{item.name}</h4>
                          <p className="text-sm text-gray-600">
                            Added: {new Date(item.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <div className="text-lg font-bold">
                          Item #{index + 1}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-lg font-semibold">Total Items:</span>
                      <span className="text-2xl font-bold">{cartItems.length}</span>
                    </div>
                    <Button
                      variant="primary"
                      onClick={checkout}
                      className="w-full"
                    >
                      Proceed to Checkout
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
              
              <div className="space-y-4">
                <OrderCard
                  orderId="#12345"
                  date="2026-02-05"
                  items={3}
                  total={3747}
                  status="Delivered"
                />
                <OrderCard
                  orderId="#12344"
                  date="2026-01-28"
                  items={1}
                  total={999}
                  status="Delivered"
                />
                <OrderCard
                  orderId="#12343"
                  date="2026-01-15"
                  items={2}
                  total={648}
                  status="Delivered"
                />
              </div>
            </div>

            {/* Architecture Info */}
            <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-lg mb-3">
                🏗️ Multi-Zone Architecture Demo
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <strong>Current Zone:</strong> Account Zone (port 3002)
                </p>
                <p>
                  <strong>Navigation:</strong> Hard navigation between zones (full page reload)
                </p>
                <p>
                  <strong>State Management:</strong> localStorage for cross-zone data persistence
                </p>
                <p>
                  <strong>Configuration:</strong> basePath: /account, assetPrefix: /account
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

interface OrderCardProps {
  orderId: string;
  date: string;
  items: number;
  total: number;
  status: string;
}

function OrderCard({ orderId, date, items, total, status }: OrderCardProps) {
  return (
    <div className="border rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h4 className="font-semibold">Order {orderId}</h4>
          <p className="text-sm text-gray-600">{date}</p>
        </div>
        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
          {status}
        </span>
      </div>
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>{items} items</span>
        <span className="font-semibold text-gray-900">${total.toLocaleString()}</span>
      </div>
    </div>
  );
}
