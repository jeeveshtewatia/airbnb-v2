'use client';

import { useMemo, useState } from 'react';
import { Map, List } from 'lucide-react';
import { useSearchStore } from '@/store/searchStore';
import { MOCK_LISTINGS } from '@/lib/mock-data';
import { Listing, SearchFilters } from '@/lib/types';
import Header from '@/components/layout/Header';
import SkipLink from '@/components/layout/SkipLink';
import Footer from '@/components/layout/Footer';
import CategoryTabs from '@/components/search/CategoryTabs';
import FilterBar from '@/components/search/FilterBar';
import FilterSheet from '@/components/search/FilterSheet';
import ListingGrid from '@/components/listings/ListingGrid';
import MapView from '@/components/map/MapView';
import DiscoveryHome from '@/components/discovery/DiscoveryHome';
import { cn } from '@/lib/utils';

function filterListings(listings: Listing[], filters: SearchFilters): Listing[] {
  return listings.filter((l) => {
    // Category
    if (filters.category !== 'all' && l.category !== filters.category) return false;
    // Place type
    if (filters.placeType === 'room' && !l.type.toLowerCase().includes('room')) return false;
    if (filters.placeType === 'entire_home' && !l.type.toLowerCase().includes('entire')) return false;
    // Price
    if (l.price.perNight < filters.priceMin || l.price.perNight > filters.priceMax) return false;
    // Bedrooms
    if (l.bedrooms < filters.minBedrooms) return false;
    // Beds
    if (l.beds < filters.minBeds) return false;
    // Bathrooms
    if (l.bathrooms < filters.minBathrooms) return false;
    // Instant book
    if (filters.instantBook && !l.instantBook) return false;
    // Free cancellation
    if (filters.freeCancellation && !l.freeCancellation) return false;
    // Amenities
    if (filters.amenities.length > 0) {
      const hasAll = filters.amenities.every((a) => l.amenities.includes(a));
      if (!hasAll) return false;
    }
    return true;
  });
}

export default function SearchPage() {
  const { filters, showMap, toggleMap, isFilterSheetOpen, hasSearched } = useSearchStore();
  const [hoveredListingId, setHoveredListingId] = useState<string | null>(null);

  const filteredListings = useMemo(() => filterListings(MOCK_LISTINGS, filters), [filters]);

  // ── Discovery mode (no search yet) ──────────────────────────────────────────
  if (!hasSearched) {
    return (
      <div className="flex flex-col min-h-screen">
        <SkipLink />
        <Header />
        {/* No category tabs / filter bar in discovery mode — matches real Airbnb */}
        <DiscoveryHome allListings={MOCK_LISTINGS} />
        <Footer />
      </div>
    );
  }

  // ── Search results mode (after location is submitted) ────────────────────────
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <SkipLink />
      <Header />
      <CategoryTabs />
      <FilterBar resultCount={filteredListings.length} />

      <main
        id="main-content"
        className="flex flex-1 overflow-hidden"
        aria-label="Search results"
      >
        {/* Listing panel */}
        <div
          className={cn(
            'flex flex-col overflow-y-auto flex-shrink-0 transition-all duration-300',
            showMap ? 'w-full lg:w-[58%]' : 'w-full'
          )}
        >
          {/* Results header */}
          <div className="flex items-center justify-between px-6 pt-5 pb-2">
            <div>
              <h1 className="text-lg font-semibold text-gray-900">
                Stays in {filters.location || 'Delhi NCR'}
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">
                Over {filteredListings.length.toLocaleString()} home{filteredListings.length !== 1 ? 's' : ''} · Prices include all fees
              </p>
            </div>

            {/* Map toggle */}
            <button
              onClick={toggleMap}
              aria-label={showMap ? 'Hide map' : 'Show map'}
              aria-pressed={showMap}
              className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-700 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-2"
            >
              {showMap ? (
                <><List className="w-4 h-4" />Hide map</>
              ) : (
                <><Map className="w-4 h-4" />Show map</>
              )}
            </button>
          </div>

          {/* Grid */}
          <ListingGrid
            listings={filteredListings}
            showMap={showMap}
            mapHoveredId={hoveredListingId}
            onCardHover={setHoveredListingId}
          />

          {filteredListings.length > 0 && (
            <div className="px-6 py-6 text-center text-sm text-gray-400">
              Showing all {filteredListings.length} homes
            </div>
          )}

          {/* Footer inside scrollable listing panel */}
          <Footer />
        </div>

        {/* Map panel — desktop only */}
        <aside
          className={cn(
            'hidden lg:block flex-1 sticky top-0 h-full overflow-hidden transition-all duration-300',
            showMap ? 'opacity-100' : 'opacity-0 pointer-events-none w-0'
          )}
          aria-label="Map"
          aria-hidden={!showMap}
        >
          <MapView
            listings={filteredListings}
            hoveredListingId={hoveredListingId}
            onHover={setHoveredListingId}
          />
        </aside>
      </main>

      {/* Mobile map FAB */}
      <div className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-30">
        <button
          onClick={toggleMap}
          aria-label={showMap ? 'Show list view' : 'Show map view'}
          className="flex items-center gap-2 px-5 py-3 bg-gray-900 text-white text-sm font-semibold rounded-full shadow-xl hover:bg-gray-700 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-2"
        >
          {showMap ? <><List className="w-4 h-4" />List</> : <><Map className="w-4 h-4" />Map</>}
        </button>
      </div>

      {/* Mobile map overlay */}
      {showMap && (
        <div className="lg:hidden fixed inset-0 z-20 pt-[calc(80px+40px+52px+48px)]">
          <MapView
            listings={filteredListings}
            hoveredListingId={hoveredListingId}
            onHover={setHoveredListingId}
          />
        </div>
      )}

      {/* Filter sheet */}
      {isFilterSheetOpen && (
        <FilterSheet resultCount={filteredListings.length} />
      )}
    </div>
  );
}
