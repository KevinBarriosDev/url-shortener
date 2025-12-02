'use client';

import { useState } from 'react';
import { UrlForm } from '@/components/url-form';
import { UrlList } from '@/components/url-list';

export default function Home() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleUrlCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 mb-4">
              URL Shortener
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-400">
              Shorten your links, track performance, and share with ease
            </p>
          </div>

          <div className="mb-8">
            <UrlForm onUrlCreated={handleUrlCreated} />
          </div>

          <div className="mb-12">
            <UrlList key={refreshKey} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 bg-white dark:bg-neutral-800 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-2 text-neutral-900 dark:text-neutral-50">
                Fast & Reliable
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                Generate short URLs instantly with high availability
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-neutral-800 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-2 text-neutral-900 dark:text-neutral-50">
                Analytics
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                Track clicks and monitor your link performance
              </p>
            </div>
            <div className="p-6 bg-white dark:bg-neutral-800 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-2 text-neutral-900 dark:text-neutral-50">
                Custom Slugs
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm">
                Create memorable links with custom short codes
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
