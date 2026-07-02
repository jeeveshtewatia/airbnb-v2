export type Badge = 'guest_favourite' | 'superhost' | 'new';

export type PlaceType = 'any' | 'room' | 'entire_home';

export type Category =
  | 'all'
  | 'trending'
  | 'beach'
  | 'countryside'
  | 'city'
  | 'mountain'
  | 'lake'
  | 'luxe'
  | 'tiny_home'
  | 'pool'
  | 'design'
  | 'cabin'
  | 'tropical';

export interface ListingLocation {
  city: string;
  country: string;
  neighborhood?: string;
  lat: number;
  lng: number;
}

export interface ListingPrice {
  perNight: number;
  total: number;
  currency: string;
  currencySymbol: string;
  includesAllFees: boolean;
  nights: number;
}

export interface ListingRating {
  score: number;
  count: number;
}

export interface ListingDates {
  checkIn: string;
  checkOut: string;
}

export interface Listing {
  id: string;
  title: string;
  type: string;
  location: ListingLocation;
  images: string[];
  price: ListingPrice;
  rating: ListingRating;
  badge?: Badge;
  beds: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  amenities: string[];
  instantBook: boolean;
  freeCancellation: boolean;
  dates: ListingDates;
  category: Category;
}

export interface SearchFilters {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  placeType: PlaceType;
  priceMin: number;
  priceMax: number;
  minBedrooms: number;
  minBeds: number;
  minBathrooms: number;
  amenities: string[];
  instantBook: boolean;
  freeCancellation: boolean;
  category: Category;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}
