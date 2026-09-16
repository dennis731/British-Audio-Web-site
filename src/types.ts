export type Category =
  | 'Turntable'
  | 'Integrated Amplifier'
  | 'Pre-Amplifier'
  | 'Power Amplifier'
  | 'Bookshelf Speakers'
  | 'Floorstanding Speakers'
  | 'Digital / Source'
  | 'Component';

export type ConditionFlag =
  | 'Serviced'
  | 'Recapped'
  | 'Mint'
  | 'Original Box'
  | 'Needs Repair/Parts';

export type ListingType = 'Buy Now' | 'Reserve Met' | 'No Reserve' | 'Classified';

export type ListingStatus = 'Active' | 'Sold' | 'Closes Soon';

export interface Listing {
  source_id: string;
  status: ListingStatus | string;
  brand: string;
  model: string;
  category: Category;
  listing_type: ListingType | string;
  price_nzd: number;
  condition_flags: ConditionFlag[];
  seller: string;
  closes: string;
  cover_image: string;
  url: string;
  date_scraped: string;
  specs?: Record<string, string>;
  description?: string;
  benchmark_price_nzd?: number;
}

export interface FilterState {
  search: string;
  category: string;
  brand: string;
  conditionFlags: ConditionFlag[];
  listingType: string;
  minPrice: number;
  maxPrice: number;
  status: string;
  dealOnly: boolean;
}

export type SortOption =
  | 'deal_score'
  | 'price_asc'
  | 'price_desc'
  | 'closes_soon'
  | 'brand_asc';

export type Currency = 'NZD' | 'GBP' | 'AUD';
