-- Create the urls table
CREATE TABLE IF NOT EXISTS urls (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  short_code TEXT UNIQUE NOT NULL,
  original_url TEXT NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  clicks INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  last_accessed TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE,
  custom_slug BOOLEAN DEFAULT false
);

-- Create index on short_code for faster lookups
CREATE INDEX IF NOT EXISTS idx_urls_short_code ON urls(short_code);

-- Create index on user_id for user dashboard queries
CREATE INDEX IF NOT EXISTS idx_urls_user_id ON urls(user_id);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_urls_created_at ON urls(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE urls ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can read URLs (for redirection)
CREATE POLICY "Anyone can read URLs"
  ON urls FOR SELECT
  USING (true);

-- Policy: Authenticated users can insert their own URLs
CREATE POLICY "Users can insert their own URLs"
  ON urls FOR INSERT
  WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- Policy: Users can update their own URLs
CREATE POLICY "Users can update their own URLs"
  ON urls FOR UPDATE
  USING (auth.uid() = user_id);

-- Policy: Users can delete their own URLs
CREATE POLICY "Users can delete their own URLs"
  ON urls FOR DELETE
  USING (auth.uid() = user_id);

-- Function to increment clicks (with SECURITY DEFINER to bypass RLS)
CREATE OR REPLACE FUNCTION increment_url_clicks(url_short_code TEXT)
RETURNS void AS $$
BEGIN
  UPDATE urls
  SET clicks = clicks + 1,
      last_accessed = timezone('utc'::text, now())
  WHERE short_code = url_short_code;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission to anon and authenticated users
GRANT EXECUTE ON FUNCTION increment_url_clicks(TEXT) TO anon, authenticated;
