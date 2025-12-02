'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Copy, Check, Loader2 } from 'lucide-react';

interface ShortenedUrl {
  short_code: string;
  original_url: string;
}

interface UrlFormProps {
  onUrlCreated?: () => void;
}

export function UrlForm({ onUrlCreated }: UrlFormProps) {
  const [url, setUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ShortenedUrl | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/urls', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          original_url: url,
          custom_slug: customSlug || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to shorten URL');
      }

      setResult(data);
      setUrl('');
      setCustomSlug('');

      // Notify parent that a new URL was created
      onUrlCreated?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shortUrl = result
    ? `${window.location.origin}/${result.short_code}`
    : '';

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Shorten a URL</CardTitle>
          <CardDescription>
            Enter a long URL to get a short, shareable link
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="url">Long URL</Label>
              <Input
                id="url"
                type="url"
                placeholder="https://example.com/very/long/url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="customSlug">
                Custom Slug (optional)
              </Label>
              <Input
                id="customSlug"
                type="text"
                placeholder="my-custom-link"
                value={customSlug}
                onChange={(e) => setCustomSlug(e.target.value)}
                pattern="[a-zA-Z0-9-]{3,20}"
                title="3-20 characters, letters, numbers, and hyphens only"
              />
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                3-20 characters, letters, numbers, and hyphens only
              </p>
            </div>

            {error && (
              <div className="p-3 text-sm text-red-600 bg-red-50 dark:bg-red-950 dark:text-red-400 rounded-md">
                {error}
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full transition-all active:scale-95">
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? 'Shortening...' : 'Shorten URL'}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-900">
          <CardHeader>
            <CardTitle className="text-green-900 dark:text-green-100">
              Success!
            </CardTitle>
            <CardDescription className="text-green-700 dark:text-green-300">
              Your shortened URL is ready
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Input
                value={shortUrl}
                readOnly
                className="bg-white dark:bg-neutral-900"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => copyToClipboard(shortUrl)}
                className="transition-all active:scale-95"
              >
                {copied ? (
                  <>
                    <Check className="mr-2 h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                  </>
                )}
              </Button>
            </div>
            <p className="text-sm text-green-700 dark:text-green-300">
              Original: {result.original_url}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
