import { redirect, notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';

interface PageProps {
  params: Promise<{
    shortCode: string;
  }>;
}

export default async function RedirectPage({ params }: PageProps) {
  const { shortCode } = await params;

  // Fetch the URL from database
  const { data: url, error } = await supabase
    .from('urls')
    .select('original_url, expires_at')
    .eq('short_code', shortCode)
    .single();

  // If URL not found, show 404
  if (error || !url) {
    notFound();
  }

  // Check if URL has expired
  if (url.expires_at && new Date(url.expires_at) < new Date()) {
    notFound();
  }

  // Increment click counter
  await supabase.rpc('increment_url_clicks', { url_short_code: shortCode });

  // Redirect to original URL
  redirect(url.original_url);
}
