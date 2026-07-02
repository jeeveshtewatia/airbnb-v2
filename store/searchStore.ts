import { create } from 'zustand';
import { SearchFilters, Category, PlaceType } from '@/lib/types';
import { PRICE_RANGE } from '@/lib/mock-data';

interface SearchState {
  filters: SearchFilters;
  showMap: boolean;
  isFilterSheetOpen: boolean;
  savedListings: Set<string>;
  hasSearched: boolean; // true once user performs a location search

  // Actions
  setFilters: (filters: Partial<SearchFilters>) => void;
  resetFilters: () => void;
  toggleMap: () => void;
  setFilterSheetOpen: (open: boolean) => void;
  toggleSavedListing: (id: string) => void;
  setCategory: (category: Category) => void;
  submitSearch: (location: string, checkIn?: Date | null, checkOut?: Date | null, guests?: number) => void;
}

const defaultFilters: SearchFilters = {
  location: '',          // empty — no preset, matches real Airbnb
  checkIn: null,
  checkOut: null,
  guests: 1,
  placeType: 'any',
  priceMin: PRICE_RANGE.min,
  priceMax: PRICE_RANGE.max,
  minBedrooms: 0,
  minBeds: 0,
  minBathrooms: 0,
  amenities: [],
  instantBook: false,
  freeCancellation: false,
  category: 'all',
};

export const useSearchStore = create<SearchState>((set) => ({
  filters: { ...defaultFilters },
  showMap: false,         // map hidden until user searches a location
  isFilterSheetOpen: false,
  savedListings: new Set(),
  hasSearched: false,     // discovery mode until first search

  setFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    })),

  resetFilters: () =>
    set({ filters: { ...defaultFilters } }),

  toggleMap: () =>
    set((state) => ({ showMap: !state.showMap })),

  setFilterSheetOpen: (open) =>
    set({ isFilterSheetOpen: open }),

  toggleSavedListing: (id) =>
    set((state) => {
      const next = new Set(state.savedListings);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return { savedListings: next };
    }),

  setCategory: (category) =>
    set((state) => ({
      filters: { ...state.filters, category },
    })),

  submitSearch: (location, checkIn, checkOut, guests) =>
    set((state) => ({
      filters: {
        ...state.filters,
        location,
        checkIn: checkIn ?? state.filters.checkIn,
        checkOut: checkOut ?? state.filters.checkOut,
        guests: guests ?? state.filters.guests,
      },
      hasSearched: true,
      showMap: true,   // reveal map once user searches
    })),
}));
