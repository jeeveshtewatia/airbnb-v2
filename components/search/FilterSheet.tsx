'use client';

import { useEffect, useRef } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import { useSearchStore } from '@/store/searchStore';
import { cn, formatCurrency } from '@/lib/utils';
import { PlaceType } from '@/lib/types';
import { PRICE_RANGE, AMENITY_LABELS } from '@/lib/mock-data';
import { MOCK_LISTINGS } from '@/lib/mock-data';

const AMENITIES_TO_SHOW = ['wifi', 'kitchen', 'pool', 'jacuzzi', 'air_conditioning', 'free_parking', 'workspace', 'breakfast_included', 'bathtub', 'bbq'];

function CounterInput({
  label,
  value,
  min = 0,
  max = 10,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <div>
        <p className="text-sm font-medium text-gray-900">{label}</p>
        <p className="text-xs text-gray-500">Any</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Decrease ${label}`}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-6 text-center text-sm font-medium tabular-nums">
          {value === 0 ? 'Any' : `${value}+`}
        </span>
        <button
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`Increase ${label}`}
          className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:border-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

interface FilterSheetProps {
  resultCount: number;
}

export default function FilterSheet({ resultCount }: FilterSheetProps) {
  const { isFilterSheetOpen, setFilterSheetOpen, filters, setFilters, resetFilters } = useSearchStore();
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Focus trap
  useEffect(() => {
    if (isFilterSheetOpen) {
      closeRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isFilterSheetOpen]);

  // Escape to close
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFilterSheetOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setFilterSheetOpen]);

  if (!isFilterSheetOpen) return null;

  const placeTypes: { value: PlaceType; label: string; desc: string }[] = [
    { value: 'any', label: 'Any type', desc: 'Rooms, entire homes, or any type' },
    { value: 'room', label: 'Room', desc: 'A private or shared room in a home' },
    { value: 'entire_home', label: 'Entire home', desc: 'A home all to yourself' },
  ];

  const toggleAmenity = (key: string) => {
    const current = filters.amenities;
    setFilters({
      amenities: current.includes(key)
        ? current.filter((a) => a !== key)
        : [...current, key],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label="Filters"
    >
      {/* Backdrop */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => setFilterSheetOpen(false)}
        aria-hidden="true"
      />

      {/* Panel — slides in from right on desktop, bottom on mobile */}
      <div
        ref={panelRef}
        className={cn(
          'relative ml-auto flex flex-col bg-white h-full overflow-hidden',
          'w-full sm:w-[480px] shadow-2xl animate-fade-in'
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <button
            ref={closeRef}
            onClick={() => setFilterSheetOpen(false)}
            aria-label="Close filters"
            className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
          >
            <X className="w-5 h-5 text-gray-700" />
          </button>
          <h2 className="text-base font-semibold text-gray-900">Filters</h2>
          <button
            onClick={resetFilters}
            className="text-sm font-medium text-gray-700 underline hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
          >
            Clear all
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">
          {/* Type of place */}
          <section className="px-6 py-6 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Type of place</h3>
            <div className="grid grid-cols-3 gap-2">
              {placeTypes.map((pt) => (
                <button
                  key={pt.value}
                  onClick={() => setFilters({ placeType: pt.value })}
                  aria-pressed={filters.placeType === pt.value}
                  className={cn(
                    'flex flex-col items-center gap-1 p-3 rounded-xl border text-center transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]',
                    filters.placeType === pt.value
                      ? 'border-gray-900 bg-gray-50 shadow-sm'
                      : 'border-gray-200 hover:border-gray-400'
                  )}
                >
                  <span className="text-sm font-semibold text-gray-900">{pt.label}</span>
                  <span className="text-xs text-gray-500 leading-snug">{pt.desc}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Price range */}
          <section className="px-6 py-6 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900 mb-1">Price range</h3>
            <p className="text-sm text-gray-500 mb-5">Per night, includes all fees</p>

            {/* Range slider */}
            <div className="relative h-1 bg-gray-200 rounded-full mx-3 mb-6">
              <div
                className="absolute h-full bg-gray-900 rounded-full"
                style={{
                  left: `${((filters.priceMin - PRICE_RANGE.min) / (PRICE_RANGE.max - PRICE_RANGE.min)) * 100}%`,
                  right: `${100 - ((filters.priceMax - PRICE_RANGE.min) / (PRICE_RANGE.max - PRICE_RANGE.min)) * 100}%`,
                }}
              />
              <input
                type="range"
                min={PRICE_RANGE.min}
                max={PRICE_RANGE.max}
                step={PRICE_RANGE.step}
                value={filters.priceMin}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (v < filters.priceMax) setFilters({ priceMin: v });
                }}
                className="absolute w-full h-full opacity-0 cursor-pointer"
                aria-label="Minimum price"
                aria-valuemin={PRICE_RANGE.min}
                aria-valuemax={PRICE_RANGE.max}
                aria-valuenow={filters.priceMin}
                aria-valuetext={formatCurrency(filters.priceMin)}
              />
              <input
                type="range"
                min={PRICE_RANGE.min}
                max={PRICE_RANGE.max}
                step={PRICE_RANGE.step}
                value={filters.priceMax}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (v > filters.priceMin) setFilters({ priceMax: v });
                }}
                className="absolute w-full h-full opacity-0 cursor-pointer"
                aria-label="Maximum price"
                aria-valuemin={PRICE_RANGE.min}
                aria-valuemax={PRICE_RANGE.max}
                aria-valuenow={filters.priceMax}
                aria-valuetext={formatCurrency(filters.priceMax)}
              />
            </div>

            <div className="flex gap-3">
              <div className="flex-1 border border-gray-200 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Min price</p>
                <p className="text-sm font-semibold">{formatCurrency(filters.priceMin)}</p>
              </div>
              <div className="flex items-center text-gray-300">–</div>
              <div className="flex-1 border border-gray-200 rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Max price</p>
                <p className="text-sm font-semibold">{formatCurrency(filters.priceMax)}</p>
              </div>
            </div>
          </section>

          {/* Rooms & beds */}
          <section className="px-6 py-6 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900 mb-2">Rooms and beds</h3>
            <CounterInput
              label="Bedrooms"
              value={filters.minBedrooms}
              onChange={(v) => setFilters({ minBedrooms: v })}
            />
            <CounterInput
              label="Beds"
              value={filters.minBeds}
              onChange={(v) => setFilters({ minBeds: v })}
            />
            <CounterInput
              label="Bathrooms"
              value={filters.minBathrooms}
              onChange={(v) => setFilters({ minBathrooms: v })}
            />
          </section>

          {/* Amenities */}
          <section className="px-6 py-6 border-b border-gray-100">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Amenities</h3>
            <div className="grid grid-cols-2 gap-3">
              {AMENITIES_TO_SHOW.map((key) => {
                const isActive = filters.amenities.includes(key);
                return (
                  <button
                    key={key}
                    onClick={() => toggleAmenity(key)}
                    aria-pressed={isActive}
                    className={cn(
                      'flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium text-left transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]',
                      isActive
                        ? 'border-gray-900 bg-gray-50 text-gray-900'
                        : 'border-gray-200 text-gray-700 hover:border-gray-400'
                    )}
                  >
                    <span className={cn(
                      'w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 transition-all',
                      isActive ? 'bg-gray-900 border-gray-900' : 'border-gray-300'
                    )}>
                      {isActive && (
                        <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </span>
                    {AMENITY_LABELS[key] || key}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Quick toggles */}
          <section className="px-6 py-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">Booking options</h3>
            <div className="space-y-4">
              {[
                { key: 'instantBook' as const, label: 'Instant Book', desc: 'Book without waiting for host approval' },
                { key: 'freeCancellation' as const, label: 'Free cancellation', desc: 'Flexible plans with no penalties' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{label}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{desc}</p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={filters[key]}
                    onClick={() => setFilters({ [key]: !filters[key] })}
                    className={cn(
                      'relative inline-flex h-6 w-11 items-center rounded-full transition-colors flex-shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF385C]',
                      filters[key] ? 'bg-gray-900' : 'bg-gray-200'
                    )}
                  >
                    <span className="sr-only">Toggle {label}</span>
                    <span
                      className={cn(
                        'inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform',
                        filters[key] ? 'translate-x-6' : 'translate-x-1'
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 bg-white shadow-[0_-1px_8px_rgba(0,0,0,0.06)]">
          <button
            onClick={resetFilters}
            className="text-sm font-semibold underline hover:text-gray-600 focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
          >
            Clear all
          </button>
          <button
            onClick={() => setFilterSheetOpen(false)}
            className="px-6 py-3 bg-[#FF385C] hover:bg-[#E31C5F] text-white text-sm font-semibold rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-2"
          >
            Show {resultCount.toLocaleString()} {resultCount === 1 ? 'home' : 'homes'}
          </button>
        </div>
      </div>
    </div>
  );
}
