export interface Url {
  id: string;
  short_code: string;
  original_url: string;
  user_id?: string;
  clicks: number;
  created_at: string;
  last_accessed?: string;
  expires_at?: string;
  custom_slug: boolean;
}

export interface CreateUrlInput {
  original_url: string;
  custom_slug?: string;
  expires_at?: string;
}

export interface UrlStats {
  total_urls: number;
  total_clicks: number;
  recent_urls: Url[];
}
