export interface Listing {
  id: string;
  title: string;
  brand: string;
  price: string;          // e.g. "$450.00"
  category: string;
  condition_flags: string[];
  url: string;
  images: string[];
  first_seen?: string;
  last_seen?: string;
  price_history?: { date: string; price: string }[];
  sold_at?: string;
  status: string;
  updated_at?: string;
}

export interface DisplayListing extends Listing {
  price_nzd: number;       // parsed numeric price
  markup_price: number;    // price + 15%
}