'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Star, Heart, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { Listing } from '@/lib/types';
import { useSearchStore } from '@/store/searchStore';
import { cn, formatCurrency, formatRating } from '@/lib/utils';

interface DiscoveryRowProps {
  title: string;
  subtitle?: string;
  listings: Listing[];
}

function DiscoveryCard({ listing }: { listing: Listing }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const { savedListings, toggleSavedListing, submitSearch } = useSearchStore();
  const isSaved = savedListings.has(listing.id);

  return (
    <article
      className="flex-shrink-0 w-56 sm:w-64 cursor-pointer group"
      tabIndex={0}
      aria-label={`${listing.title}, ${formatCurrency(listing.price.perNight, listing.price.currencySymbol)} per night`}
      onClick={() => submitSearch(listing.location.city + ', ' + listing.location.country)}
      onKeyDown={(e) => { if (e.key === 'Enter') submitSearch(listing.location.city + ', ' + listing.location.country); }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-2.5">
        {!imgLoaded && <div className="absolute inset-0 skeleton" />}
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          sizes="256px"
          className={cn(
            'object-cover transition-all duration-300 group-hover:scale-[1.03]',
            imgLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setImgLoaded(true)}
        />
        {/* Badge */}
        {listing.badge && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm text-xs font-semibold px-2 py-0.5 rounded-full text-gray-900">
            {listing.badge === 'guest_favourite' ? '🏆 Guest favourite'
              : listing.badge === 'superhost' ? '⭐ Superhost'
              : '✨ New'}
          </div>
        )}
        {/* Heart */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleSavedListing(listing.id); }}
          aria-label={isSaved ? `Remove ${listing.title} from wishlist` : `Save ${listing.title}`}
          aria-pressed={isSaved}
          className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full bg-white/80 hover:bg-white transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          <Heart className={cn('w-3.5 h-3.5 transition-colors', isSaved ? 'fill-[#FF385C] text-[#FF385C]' : 'text-gray-600')} />
        </button>
      </div>
      {/* Info */}
      <div>
        <div className="flex items-start justify-between gap-1">
          <p className="text-sm font-semibold text-gray-900 line-clamp-1 flex-1">{listing.location.city}</p>
          {listing.rating.count > 0 && (
            <div className="flex items-center gap-0.5 flex-shrink-0">
              <Star className="w-3 h-3 fill-gray-900 text-gray-900" />
              <span className="text-xs font-medium text-gray-900">{formatRating(listing.rating.score)}</span>
            </div>
          )}
        </div>
        <p className="text-xs text-gray-500 line-clamp-1">{listing.title}</p>
        <p className="text-xs text-gray-500 mt-0.5">
          <span className="font-semibold text-gray-900">{formatCurrency(listing.price.total, listing.price.currencySymbol)}</span>
          {' '}for {listing.price.nights} nights
        </p>
      </div>
    </article>
  );
}

function DiscoveryRow({ title, subtitle, listings }: DiscoveryRowProps) {
  const scrollRef = useState<HTMLDivElement | null>(null);
  const [ref, setRef] = useState<HTMLDivElement | null>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const scroll = (dir: 'left' | 'right') => {
    if (!ref) return;
    ref.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
    setTimeout(() => {
      if (!ref) return;
      setCanLeft(ref.scrollLeft > 10);
      setCanRight(ref.scrollLeft + ref.clientWidth < ref.scrollWidth - 10);
    }, 350);
  };

  if (listings.length === 0) return null;

  return (
    <section className="mb-10">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => scroll('left')}
            disabled={!canLeft}
            aria-label="Scroll left"
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-400 disabled:opacity-30 transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canRight}
            aria-label="Scroll right"
            className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-gray-400 disabled:opacity-30 transition-all focus-visible:outline-2 focus-visible:outline-[#FF385C]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div
        ref={setRef}
        className="flex gap-4 overflow-x-auto pb-1"
        style={{ scrollbarWidth: 'none' }}
        onScroll={() => {
          if (!ref) return;
          setCanLeft(ref.scrollLeft > 10);
          setCanRight(ref.scrollLeft + ref.clientWidth < ref.scrollWidth - 10);
        }}
      >
        {listings.map((listing) => (
          <DiscoveryCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}

interface DiscoveryHomeProps {
  allListings: Listing[];
}

export default function DiscoveryHome({ allListings }: DiscoveryHomeProps) {
  const { submitSearch } = useSearchStore();

  const nearbyListings = allListings.filter((l) => l.category === 'city');
  const luxeListings = allListings.filter((l) => l.category === 'luxe');
  const natureListings = allListings.filter((l) => ['countryside', 'mountain', 'cabin'].includes(l.category));
  const superhostListings = allListings.filter((l) => l.badge === 'superhost');
  const favouriteListings = allListings.filter((l) => l.badge === 'guest_favourite');

  const quickDestinations = [
    { label: 'Gurugram', icon: '🌆', sub: '~30 min drive' },
    { label: 'New Delhi', icon: '🏛️', sub: '~45 min drive' },
    { label: 'Noida', icon: '🏙️', sub: '~1 hr drive' },
    { label: 'Manesar', icon: '🌾', sub: '~45 min drive' },
    { label: 'Alwar', icon: '⛰️', sub: '~2 hr drive' },
    { label: 'Faridabad', icon: '🏭', sub: '~1 hr drive' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <div className="mx-auto max-w-[1400px] px-6 py-8">

        {/* Quick search destinations */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Where to?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickDestinations.map((dest) => (
              <button
                key={dest.label}
                onClick={() => submitSearch(dest.label + ', India')}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl hover:border-gray-400 hover:shadow-sm transition-all text-left group focus-visible:outline-2 focus-visible:outline-[#FF385C]"
              >
                <span className="text-2xl flex-shrink-0">{dest.icon}</span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{dest.label}</p>
                  <p className="text-xs text-gray-500">{dest.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Rows */}
        <DiscoveryRow
          title="Guest favourites nearby"
          subtitle="Homes guests love again and again"
          listings={favouriteListings}
        />
        <DiscoveryRow
          title="City stays around Delhi NCR"
          subtitle="Urban comfort in the heart of the city"
          listings={nearbyListings}
        />
        <DiscoveryRow
          title="Luxe collection"
          subtitle="Top-tier properties for the discerning traveller"
          listings={luxeListings}
        />
        <DiscoveryRow
          title="Escape to nature"
          subtitle="Countryside, mountains, and forest retreats"
          listings={natureListings}
        />
        <DiscoveryRow
          title="Superhost stays"
          subtitle="Exceptional hosts with outstanding reviews"
          listings={superhostListings}
        />

        {/* Search CTA */}
        <div className="mt-6 py-12 flex flex-col items-center text-center border-t border-gray-100">
          <div className="w-14 h-14 bg-[#FFF0F3] rounded-full flex items-center justify-center mb-4">
            <Search className="w-7 h-7 text-[#FF385C]" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Search for your perfect stay</h3>
          <p className="text-sm text-gray-500 max-w-sm mb-5">
            Enter a destination above to see all available listings with the map view.
          </p>
          <button
            onClick={() => submitSearch('Gurugram, India')}
            className="px-6 py-3 bg-[#FF385C] hover:bg-[#E31C5F] text-white text-sm font-semibold rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-2"
          >
            Explore Gurugram
          </button>
        </div>
      </div>
    </div>
  );
}
