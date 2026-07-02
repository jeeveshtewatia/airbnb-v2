'use client';

import { SlidersHorizontal, Zap, RotateCcw, X } from 'lucide-react';
import { useSearchStore } from '@/store/searchStore';
import { cn } from '@/lib/utils';
import { formatCurrency } from '@/lib/utils';
import { PRICE_RANGE } from '@/lib/mock-data';

interface ChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
  onClear?: () => void;
  ariaLabel?: string;
}

function FilterChip({ label, active, onClick, onClear, ariaLabel }: ChipProps) {
  return (
    <button
      onClick={onClick}
      aria-label={ariaLabel || label}
      aria-pressed={active}
      className={cn(
        'flex items-center gap-1.5 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-150 whitespace-nowrap flex-shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-1',
        active
          ? 'border-gray-900 bg-gray-900 text-white shadow-sm'
          : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
      )}
    >
      {label}
      {active && onClear && (
        <span
          role="button"
          aria-label={`Clear ${label} filter`}
          tabIndex={-1}
          onClick={(e) => { e.stopPropagation(); onClear(); }}
          className="ml-0.5 opacity-70 hover:opacity-100"
        >
          <X className="w-3 h-3" />
        </span>
      )}
    </button>
  );
}

interface FilterBarProps {
  resultCount: number;
}

export default function FilterBar({ resultCount }: FilterBarProps) {
  const { filters, setFilters, setFilterSheetOpen, resetFilters } = useSearchStore();

  const hasActiveFilters =
    filters.placeType !== 'any' ||
    filters.priceMin > PRICE_RANGE.min ||
    filters.priceMax < PRICE_RANGE.max ||
    filters.minBedrooms > 0 ||
    filters.instantBook ||
    filters.freeCancellation ||
    filters.amenities.length > 0;

  const activeCount = [
    filters.placeType !== 'any',
    filters.priceMin > PRICE_RANGE.min || filters.priceMax < PRICE_RANGE.max,
    filters.minBedrooms > 0,
    filters.minBeds > 0,
    filters.instantBook,
    filters.freeCancellation,
    ...filters.amenities.map(() => true),
  ].filter(Boolean).length;

  const placeTypeLabel =
    filters.placeType === 'entire_home'
      ? 'Entire home'
      : filters.placeType === 'room'
      ? 'Private room'
      : 'Type of place';

  const priceLabel =
    filters.priceMin > PRICE_RANGE.min || filters.priceMax < PRICE_RANGE.max
      ? `${formatCurrency(filters.priceMin)} – ${formatCurrency(filters.priceMax)}`
      : 'Price range';

  const bedroomLabel =
    filters.minBedrooms > 0
      ? `${filters.minBedrooms}+ bedroom${filters.minBedrooms > 1 ? 's' : ''}`
      : 'Bedrooms';

  return (
    <div className="bg-white border-b border-gray-100">
      <div className="mx-auto max-w-[1400px] px-6 py-3 flex items-center gap-3">
        {/* Main filters button */}
        <button
          onClick={() => setFilterSheetOpen(true)}
          aria-label={`Open all filters${activeCount > 0 ? `, ${activeCount} active` : ''}`}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all duration-150 flex-shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-1',
            hasActiveFilters
              ? 'border-gray-900 bg-gray-900 text-white'
              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400'
          )}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters</span>
          {activeCount > 0 && (
            <span className="flex items-center justify-center w-5 h-5 bg-white text-gray-900 text-xs font-bold rounded-full -mr-1">
              {activeCount}
            </span>
          )}
        </button>

        <div className="w-px h-6 bg-gray-200 flex-shrink-0" aria-hidden="true" />

        {/* Scrollable quick filters */}
        <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          <FilterChip
            label={placeTypeLabel}
            active={filters.placeType !== 'any'}
            ariaLabel="Filter by type of place"
            onClick={() => setFilterSheetOpen(true)}
            onClear={() => setFilters({ placeType: 'any' })}
          />
          <FilterChip
            label={priceLabel}
            active={filters.priceMin > PRICE_RANGE.min || filters.priceMax < PRICE_RANGE.max}
            ariaLabel="Filter by price range"
            onClick={() => setFilterSheetOpen(true)}
            onClear={() => setFilters({ priceMin: PRICE_RANGE.min, priceMax: PRICE_RANGE.max })}
          />
          <FilterChip
            label={bedroomLabel}
            active={filters.minBedrooms > 0}
            ariaLabel="Filter by number of bedrooms"
            onClick={() => setFilterSheetOpen(true)}
            onClear={() => setFilters({ minBedrooms: 0 })}
          />
          <FilterChip
            label="Instant Book"
            active={filters.instantBook}
            onClick={() => setFilters({ instantBook: !filters.instantBook })}
            onClear={() => setFilters({ instantBook: false })}
          />
          <FilterChip
            label="Free cancellation"
            active={filters.freeCancellation}
            onClick={() => setFilters({ freeCancellation: !filters.freeCancellation })}
            onClear={() => setFilters({ freeCancellation: false })}
          />
        </div>

        {/* Result count + clear */}
        <div className="ml-auto flex items-center gap-3 flex-shrink-0">
          <span className="text-sm text-gray-500 whitespace-nowrap hidden sm:block">
            {resultCount.toLocaleString()} {resultCount === 1 ? 'home' : 'homes'}
          </span>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-gray-900 underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
              aria-label="Clear all active filters"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Clear all
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
