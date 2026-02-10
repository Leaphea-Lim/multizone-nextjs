"use client";

import { ProductCard } from "@apple-multizone/ui";
import { useState } from "react";
import { getAllProducts } from "../lib/products";

export default function ShopPage() {
  const [cart, setCart] = useState<string[]>([]);
  const products = getAllProducts; // Get products from API

  const addToCart = (productId: string, productName: string) => {
    setCart([...cart, productId]);

    // Store in localStorage for cross-zone persistence
    const currentCart = JSON.parse(localStorage.getItem("cart") || "[]");
    currentCart.push({
      id: productId,
      name: productName,
      timestamp: Date.now(),
    });
    localStorage.setItem("cart", JSON.stringify(currentCart));

    alert(
      `✅ ${productName} added to cart!\n\nCart items: ${currentCart.length}`,
    );
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Shop</h1>
          <p className="text-xl text-gray-600">
            The latest and greatest from Apple.
          </p>
        </div>
      </section>

      {/* Zone Info Banner */}
      <section className="bg-blue-50 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🛍️</span>
              <div>
                <p className="font-semibold">
                  Shop Zone - Independent Next.js App
                </p>
                <p className="text-sm text-gray-600">
                  Running on port 3001 | basePath: /shop
                </p>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              Cart items: <strong>{cart.length}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                {...product} // id, name, image, price, description
                onAddToCart={() => addToCart(product.id, product.name)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Rest of your sections stay the same... */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6">
            <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <span>🔄</span>
              Cross-Zone State Management Demo
            </h2>
            <p className="text-gray-700 mb-4">
              Cart data is stored in{" "}
              <code className="bg-yellow-100 px-2 py-1 rounded">
                localStorage
              </code>
              to persist across zone boundaries. Try adding items to cart, then
              navigate to the Account zone to see your cart persist!
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>✅ Items added to cart are saved in browser storage</p>
              <p>
                ✅ Navigate to{" "}
                <a href="/account" className="text-blue-600 hover:underline">
                  /account
                </a>{" "}
                to view your cart
              </p>
              <p>
                ✅ Data persists even with hard navigation (full page reload)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Compare Products
          </h2>

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left">Feature</th>
                  <th className="px-6 py-4 text-center">iPhone 16 Pro</th>
                  <th className="px-6 py-4 text-center">MacBook Pro</th>
                  <th className="px-6 py-4 text-center">iPad Pro</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-6 py-4 font-medium">Chip</td>
                  <td className="px-6 py-4 text-center">A17 Pro</td>
                  <td className="px-6 py-4 text-center">M3 Max</td>
                  <td className="px-6 py-4 text-center">M2</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 font-medium">Display</td>
                  <td className="px-6 py-4 text-center">6.7" OLED</td>
                  <td className="px-6 py-4 text-center">16" Liquid Retina</td>
                  <td className="px-6 py-4 text-center">12.9" Liquid Retina</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-medium">Battery Life</td>
                  <td className="px-6 py-4 text-center">29 hours</td>
                  <td className="px-6 py-4 text-center">22 hours</td>
                  <td className="px-6 py-4 text-center">10 hours</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
