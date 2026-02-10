'use client';

import React from 'react';

interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
  { label: 'Account', href: '/account' },
  { label: 'Support', href: '/support' }
];

export const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <a href="/" className="font-bold text-xl">
            🍎 Apple
          </a>

          {/* Navigation Links */}
          <div className="flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-gray-300 transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Cart */}
          <div className="flex items-center space-x-4">
            <a href="/cart" className="hover:text-gray-300">
              🛒 Cart
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
