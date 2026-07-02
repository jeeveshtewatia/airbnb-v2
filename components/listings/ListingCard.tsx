'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import { Heart, Star, ChevronLeft, ChevronRight, Zap } from 'lucide-react';
import { Listing } from '@/lib/types';
import { useSearchStore } from '@/store/searchStore';
import { cn, formatCurrency, formatRating, formatDateRange } from '@/lib/utils';

interface ListingCardProps {
  listing: Listing;
  isMapHovered?: boolean;
  onHover?: (id: string | null) => void;
}

const BADGE_CONFIG = {
  guest_favourite: { label: '🏆 Guest favourite', className: 'bg-white/95 text-gray-900' },
  superhost: { label: '⭐ Superhost', className: 'bg-white/95 text-gray-900' },
  new: { label: '✨ New', className: 'bg-white/95 text-gray-900' },
};

export default function ListingCard({ listing, isMapHovered, onHover }: ListingCardProps) {
  const [imageIndex, setImageIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { savedListings, toggleSavedListing } = useSearchStore();
  const isSaved = savedListings.has(listing.id);
  const [heartAnimating, setHeartAnimating] = useState(false);

  const handleSave = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setHeartAnimating(true);
    toggleSavedListing(listing.id);
    setTimeout(() => setHeartAnimating(false), 350);
  }, [listing.id, toggleSavedListing]);

  const prevImage = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImageIndex((i) => (i === 0 ? listing.images.length - 1 : i - 1));
  }, [listing.images.length]);

  const nextImage = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setImageIndex((i) => (i === listing.images.length - 1 ? 0 : i + 1));
  }, [listing.images.length]);

  const badge = listing.badge ? BADGE_CONFIG[listing.badge] : null;
  const hasRating = listing.rating.count > 0;

  return (
    <article
      className={cn(
        'group rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer',
        // Ring only when highlighted FROM the map pin — not on card self-hover
        isMapHovered
          ? 'ring-2 ring-gray-900 shadow-[0_8px_32px_rgba(0,0,0,0.18)] scale-[1.01]'
          : 'hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]'
      )}
      onMouseEnter={() => onHover?.(listing.id)}
      onMouseLeave={() => onHover?.(null)}
      tabIndex={0}
      aria-label={`${listing.title} — ${formatCurrency(listing.price.perNight, listing.price.currencySymbol)} per night`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') e.currentTarget.click(); }}
    >
      {/* Image carousel */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-100">
        {/* Images */}
        {listing.images.map((src, idx) => (
          <div
            key={src}
            className={cn(
              'absolute inset-0 transition-opacity duration-300',
              idx === imageIndex ? 'opacity-100' : 'opacity-0'
            )}
            aria-hidden={idx !== imageIndex}
          >
            <Image
              src={src}
              alt={idx === 0 ? listing.title : `${listing.title} – photo ${idx + 1}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn(
                'object-cover transition-transform duration-500 group-hover:scale-[1.02]',
                !imageLoaded && 'opacity-0'
              )}
              priority={false}
              onLoad={() => setImageLoaded(true)}
            />
          </div>
        ))}

        {/* Skeleton while loading */}
        {!imageLoaded && (
          <div className="absolute inset-0 skeleton" aria-hidden="true" />
        )}

        {/* Badge */}
        {badge && (
          <div
            className={cn(
              'absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold shadow-sm backdrop-blur-sm',
              badge.className
            )}
          >
            {badge.label}
          </div>
        )}

        {/* Save button */}
        <button
          onClick={handleSave}
          aria-label={isSaved ? `Remove ${listing.title} from wishlist` : `Save ${listing.title} to wishlist`}
          aria-pressed={isSaved}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full bg-white/80 hover:bg-white backdrop-blur-sm transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-all duration-200',
              isSaved ? 'fill-[#FF385C] text-[#FF385C]' : 'text-gray-700',
              heartAnimating && 'scale-125'
            )}
            style={heartAnimating ? { animation: 'heartPop 0.3s ease' } : undefined}
          />
        </button>

        {/* Prev / Next arrows */}
        {listing.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              aria-label="Previous photo"
              className={cn(
                'absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]',
                'opacity-0 group-hover:opacity-100',
                imageIndex === 0 && 'invisible'
              )}
            >
              <ChevronLeft className="w-3.5 h-3.5 text-gray-800" />
            </button>
            <button
              onClick={nextImage}
              aria-label="Next photo"
              className={cn(
                'absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-full bg-white/90 hover:bg-white shadow-sm transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]',
                'opacity-0 group-hover:opacity-100',
                imageIndex === listing.images.length - 1 && 'invisible'
              )}
            >
              <ChevronRight className="w-3.5 h-3.5 text-gray-800" />
            </button>
          </>
        )}

        {/* Dot indicators */}
        {listing.images.length > 1 && (
          <div
            className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1"
            role="tablist"
            aria-label="Image navigation"
          >
            {listing.images.map((_, idx) => (
              <button
                key={idx}
                role="tab"
                aria-selected={idx === imageIndex}
                aria-label={`Photo ${idx + 1}`}
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setImageIndex(idx); }}
                className={cn(
                  'w-1.5 h-1.5 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white',
                  idx === imageIndex ? 'bg-white w-3' : 'bg-white/60'
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Card body — proper padding on all sides */}
      <div className="px-1 pt-3 pb-3">
        {/* Title row */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 flex-1">
            {listing.title}
          </h3>
          {hasRating ? (
            <div className="flex items-center gap-1 flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-gray-900 text-gray-900" />
              <span className="text-sm font-medium text-gray-900">
                {formatRating(listing.rating.score)}
              </span>
              <span className="text-sm text-gray-500">({listing.rating.count})</span>
            </div>
          ) : (
            <span className="text-sm text-gray-500 flex-shrink-0">New</span>
          )}
        </div>

        {/* Type + location */}
        <p className="text-sm text-gray-500 mb-0.5 line-clamp-1">
          {listing.type} · {listing.location.neighborhood || listing.location.city}
        </p>

        {/* Capacity */}
        <p className="text-sm text-gray-500 mb-1">
          {listing.bedrooms} bedroom{listing.bedrooms !== 1 ? 's' : ''} · {listing.beds} bed{listing.beds !== 1 ? 's' : ''} · {listing.bathrooms} bath{listing.bathrooms !== 1 ? 's' : ''}
        </p>

        {/* Dates */}
        <p className="text-sm text-gray-500 mb-2">
          {formatDateRange(listing.dates.checkIn, listing.dates.checkOut)}
        </p>

        {/* Badges row */}
        <div className="flex items-center gap-2 flex-wrap mb-2">
          {listing.freeCancellation && (
            <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
              Free cancellation
            </span>
          )}
          {listing.instantBook && (
            <span className="flex items-center gap-1 text-xs font-medium text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
              <Zap className="w-2.5 h-2.5" />
              Instant Book
            </span>
          )}
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-1">
          <span className="text-base font-bold text-gray-900">
            {formatCurrency(listing.price.perNight, listing.price.currencySymbol)}
          </span>
          <span className="text-sm text-gray-500">/ night</span>
        </div>
        <p className="text-xs text-gray-400 mt-0.5">
          {formatCurrency(listing.price.total, listing.price.currencySymbol)} total · includes all fees
        </p>
      </div>
    </article>
  );
}
