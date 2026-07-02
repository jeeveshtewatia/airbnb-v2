'use client';

import { useState } from 'react';
import { Listing } from '@/lib/types';
import { cn, formatCurrency } from '@/lib/utils';

interface PriceBubbleProps {
  listing: Listing;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  isHovered: boolean;
  onHover: (id: string | null) => void;
}

export default function PriceBubble({ listing, x, y, isHovered, onHover }: PriceBubbleProps) {
  const [showPopover, setShowPopover] = useState(false);

  const handleClick = () => {
    setShowPopover((prev) => !prev);
    onHover(listing.id);
  };

  return (
    <div
      className="absolute"
      style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
    >
      <button
        onClick={handleClick}
        onMouseEnter={() => onHover(listing.id)}
        onMouseLeave={() => { if (!showPopover) onHover(null); }}
        aria-label={`${listing.title}: ${formatCurrency(listing.price.perNight, listing.price.currencySymbol)} per night`}
        aria-expanded={showPopover}
        className={cn(
          'price-bubble relative z-10 transition-all duration-150',
          (isHovered || showPopover) && 'active scale-110'
        )}
      >
        {formatCurrency(listing.price.perNight, listing.price.currencySymbol)}
      </button>

      {/* Mini popover card */}
      {showPopover && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-20 animate-fade-in">
          <div className="h-28 bg-gray-200 relative overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={listing.images[0]}
              alt={listing.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-3">
            <p className="text-xs font-semibold text-gray-900 line-clamp-1 mb-0.5">{listing.title}</p>
            <p className="text-xs text-gray-500 mb-1">{listing.type} · {listing.location.city}</p>
            <p className="text-xs font-bold text-gray-900">
              {formatCurrency(listing.price.perNight, listing.price.currencySymbol)}
              <span className="font-normal text-gray-500"> / night</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
