import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { generateShortCode, isValidUrl, isValidSlug } from '@/lib/url-generator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { original_url, custom_slug, expires_at } = body;

    // Validate URL
    if (!original_url || !isValidUrl(original_url)) {
      return NextResponse.json(
        { error: 'Invalid URL provided' },
        { status: 400 }
      );
    }

    // Determine short code
    let short_code = '';
    let is_custom = false;

    if (custom_slug) {
      // Validate custom slug
      if (!isValidSlug(custom_slug)) {
        return NextResponse.json(
          { error: 'Invalid custom slug. Use 3-20 alphanumeric characters and hyphens only.' },
          { status: 400 }
        );
      }

      // Check if custom slug already exists
      const { data: existing } = await supabase
        .from('urls')
        .select('short_code')
        .eq('short_code', custom_slug)
        .single();

      if (existing) {
        return NextResponse.json(
          { error: 'This custom slug is already taken' },
          { status: 409 }
        );
      }

      short_code = custom_slug;
      is_custom = true;
    } else {
      // Generate random short code
      let attempts = 0;
      const maxAttempts = 10;

      while (attempts < maxAttempts) {
        short_code = generateShortCode();

        // Check if it already exists
        const { data: existing } = await supabase
          .from('urls')
          .select('short_code')
          .eq('short_code', short_code)
          .single();

        if (!existing) {
          break;
        }

        attempts++;
      }

      if (attempts === maxAttempts) {
        return NextResponse.json(
          { error: 'Failed to generate unique short code. Please try again.' },
          { status: 500 }
        );
      }
    }

    // Insert into database
    const { data, error } = await supabase
      .from('urls')
      .insert({
        short_code,
        original_url,
        custom_slug: is_custom,
        expires_at: expires_at || null,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to create short URL' },
        { status: 500 }
      );
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Error creating short URL:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');

    const { data, error } = await supabase
      .from('urls')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Supabase error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch URLs' },
        { status: 500 }
      );
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching URLs:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
