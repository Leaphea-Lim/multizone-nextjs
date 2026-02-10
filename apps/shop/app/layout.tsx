import type { Metadata } from 'next';
import { Navigation } from '@apple-multizone/ui';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shop - Apple Multi-Zone',
  description: 'Shop Zone - Product Catalog',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        {children}
        <footer className="bg-gray-100 mt-20 py-8 text-center text-gray-600">
          <p>© 2026 Apple Multi-Zone Demo. All rights reserved.</p>
          <p className="text-sm mt-2">This is the <strong>Shop Zone</strong> (Port 3001)</p>
        </footer>
      </body>
    </html>
  );
}
