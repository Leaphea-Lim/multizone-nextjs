'use client';

import { Button } from '@apple-multizone/ui';
import { useState } from 'react';

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`🔍 Searching for: "${searchQuery}"\n\nThis is a demo - no real search performed.`);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Support</h1>
          <p className="text-xl text-gray-600">
            Get help with your Apple products.
          </p>
        </div>
      </section>

      {/* Zone Info Banner */}
      <section className="bg-green-50 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">💬</span>
            <div>
              <p className="font-semibold">Support Zone - Independent Next.js App</p>
              <p className="text-sm text-gray-600">
                Running on port 3003 | basePath: /support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4">
          <form onSubmit={handleSearch} className="mb-12">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search for help..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button variant="primary">Search</Button>
            </div>
          </form>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Popular Topics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <TopicCard
              emoji="📱"
              title="iPhone Setup"
              description="Learn how to set up your new iPhone"
              articles={24}
            />
            <TopicCard
              emoji="🔋"
              title="Battery & Charging"
              description="Optimize your device's battery life"
              articles={18}
            />
            <TopicCard
              emoji="📶"
              title="Connectivity"
              description="Wi-Fi, Bluetooth, and cellular issues"
              articles={32}
            />
            <TopicCard
              emoji="🔒"
              title="Privacy & Security"
              description="Keep your data safe and secure"
              articles={27}
            />
            <TopicCard
              emoji="☁️"
              title="iCloud"
              description="Backup, sync, and storage solutions"
              articles={19}
            />
            <TopicCard
              emoji="🔧"
              title="Repairs & Service"
              description="Get your device repaired"
              articles={15}
            />
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Contact Support</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ContactCard
              emoji="💬"
              title="Live Chat"
              description="Chat with a specialist now"
              buttonText="Start Chat"
              available={true}
            />
            <ContactCard
              emoji="📞"
              title="Phone Support"
              description="Speak with an expert"
              buttonText="Call Now"
              available={true}
            />
            <ContactCard
              emoji="🏪"
              title="Visit Store"
              description="Get in-person help"
              buttonText="Find Store"
              available={true}
            />
          </div>
        </div>
      </section>

      {/* Multi-Zone Architecture Info */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <span>🎯</span>
              Multi-Zone Architecture Demonstration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
              <div>
                <h4 className="font-semibold mb-2">Zone Characteristics:</h4>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Independent Next.js application</li>
                  <li>Own package.json & dependencies</li>
                  <li>Separate build & deployment</li>
                  <li>Isolated routing (basePath: /support)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Benefits:</h4>
                <ul className="space-y-1 list-disc list-inside">
                  <li>Team can work independently</li>
                  <li>Deploy without affecting other zones</li>
                  <li>Faster builds (smaller codebase)</li>
                  <li>Technology flexibility per zone</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-4">
            <FAQItem
              question="How do I reset my Apple ID password?"
              answer="Go to appleid.apple.com, click 'Forgot Apple ID or password', and follow the on-screen instructions."
            />
            <FAQItem
              question="How long is the warranty on Apple products?"
              answer="All Apple hardware comes with a one-year limited warranty and up to 90 days of complimentary technical support."
            />
            <FAQItem
              question="Can I upgrade my device's storage?"
              answer="iPhone and iPad storage cannot be upgraded after purchase. Consider using iCloud storage for additional space."
            />
            <FAQItem
              question="How do I check my device's warranty status?"
              answer="Visit checkcoverage.apple.com and enter your device's serial number to check warranty and support coverage."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

interface TopicCardProps {
  emoji: string;
  title: string;
  description: string;
  articles: number;
}

function TopicCard({ emoji, title, description, articles }: TopicCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer">
      <div className="text-4xl mb-3">{emoji}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-3">{description}</p>
      <p className="text-blue-600 text-sm font-medium">
        {articles} articles →
      </p>
    </div>
  );
}

interface ContactCardProps {
  emoji: string;
  title: string;
  description: string;
  buttonText: string;
  available: boolean;
}

function ContactCard({ emoji, title, description, buttonText, available }: ContactCardProps) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg text-center">
      <div className="text-5xl mb-4">{emoji}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      <Button 
        variant={available ? "primary" : "secondary"}
        className="w-full"
        onClick={() => alert(`${title} - This is a demo`)}
      >
        {buttonText}
      </Button>
      {available && (
        <p className="text-green-600 text-xs mt-2 font-medium">● Available now</p>
      )}
    </div>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50"
      >
        <span className="font-semibold">{question}</span>
        <span className="text-2xl">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="px-6 pb-4 text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
}
