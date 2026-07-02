'use client';

import { Listing } from '@/lib/types';
import { useSearchStore } from '@/store/searchStore';
import { cn } from '@/lib/utils';
import ListingCard from './ListingCard';
import ListingCardSkeleton from './ListingCardSkeleton';
import EmptyState from './EmptyState';

interface ListingGridProps {
  listings: Listing[];
  isLoading?: boolean;
  showMap: boolean;
  // hoveredListingId comes FROM the map panel only — not from card self-hover
  mapHoveredId?: string | null;
  // Called when a card is hovered, to sync TO the map
  onCardHover?: (id: string | null) => void;
}

export default function ListingGrid({
  listings,
  isLoading,
  showMap,
  mapHoveredId,
  onCardHover,
}: ListingGridProps) {
  const { resetFilters } = useSearchStore();

  if (isLoading) {
    return (
      <div
        className={cn(
          'grid gap-6 p-6',
          showMap
            ? 'grid-cols-1 sm:grid-cols-2'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        )}
        aria-busy="true"
        aria-label="Loading listings"
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <ListingCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return <EmptyState onReset={resetFilters} />;
  }

  return (
    <section
      id="main-content"
      aria-label={`${listings.length} listings found`}
      className={cn(
        'grid gap-6 p-6',
        showMap
          ? 'grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
      )}
    >
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          // Ring only fires when the MAP pin is hovered, not card self-hover
          isMapHovered={mapHoveredId === listing.id}
          // Card hover syncs outward to the map only
          onHover={onCardHover}
        />
      ))}
    </section>
  );
}
