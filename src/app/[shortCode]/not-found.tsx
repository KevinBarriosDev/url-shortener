import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader>
          <CardTitle className="text-2xl">URL Not Found</CardTitle>
          <CardDescription>
            This short URL doesn&apos;t exist or has expired
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-neutral-600 dark:text-neutral-400">
            The short link you&apos;re looking for doesn&apos;t exist, has been deleted, or has expired.
          </p>
          <Link href="/">
            <Button className="w-full">
              Create a New Short URL
            </Button>
          </Link>
        </CardContent>
      </Card>
    </main>
  );
}
