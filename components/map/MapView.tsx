'use client';

import { useState } from 'react';
import { ZoomIn, ZoomOut, Maximize2, MapPin } from 'lucide-react';
import { Listing } from '@/lib/types';
import PriceBubble from './PriceBubble';
import { cn } from '@/lib/utils';

interface MapViewProps {
  listings: Listing[];
  hoveredListingId?: string | null;
  onHover?: (id: string | null) => void;
}

// Map bounds for the Delhi NCR area (what we're showing)
const MAP_BOUNDS = {
  north: 28.72,
  south: 27.30,
  east: 77.55,
  west: 76.55,
};

function latLngToPercent(lat: number, lng: number) {
  const x = ((lng - MAP_BOUNDS.west) / (MAP_BOUNDS.east - MAP_BOUNDS.west)) * 100;
  const y = ((MAP_BOUNDS.north - lat) / (MAP_BOUNDS.north - MAP_BOUNDS.south)) * 100;
  return { x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) };
}

// Street grid path data for a stylized Delhi NCR map (SVG viewBox 0 0 800 600)
const MAP_PATHS = {
  water: [
    'M 380 140 Q 400 160 390 200 Q 385 230 395 250',
    'M 540 280 Q 560 300 555 330',
  ],
  mainRoads: [
    'M 0 300 L 800 300',
    'M 400 0 L 400 600',
    'M 0 200 Q 200 180 400 200 Q 600 220 800 200',
    'M 0 400 Q 200 380 400 390 Q 600 400 800 380',
    'M 150 0 L 250 600',
    'M 550 0 L 650 600',
    'M 0 100 Q 400 120 800 100',
    'M 0 500 Q 400 480 800 500',
    'M 100 0 Q 80 300 100 600',
    'M 700 0 Q 720 300 700 600',
  ],
  secondaryRoads: [
    'M 0 150 Q 400 170 800 150',
    'M 0 450 Q 400 430 800 450',
    'M 200 0 L 200 600',
    'M 600 0 L 600 600',
    'M 300 0 L 320 600',
    'M 480 0 L 500 600',
    'M 0 350 Q 400 330 800 350',
    'M 0 250 Q 400 270 800 250',
  ],
};

export default function MapView({ listings, hoveredListingId, onHover }: MapViewProps) {
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleZoomIn = () => setZoom((z) => Math.min(z + 0.25, 2));
  const handleZoomOut = () => setZoom((z) => Math.max(z - 0.25, 0.5));

  return (
    <div
      className={cn(
        'relative bg-[#e8eef2] overflow-hidden',
        isFullscreen ? 'fixed inset-0 z-50' : 'h-full'
      )}
      role="region"
      aria-label="Map showing listing locations"
    >
      {/* SVG Map background */}
      <div
        className="absolute inset-0 transition-transform duration-300 origin-center"
        style={{ transform: `scale(${zoom})` }}
      >
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Background */}
          <rect width="800" height="600" fill="#e8eef2" />

          {/* Green areas / parks */}
          <ellipse cx="320" cy="280" rx="60" ry="40" fill="#d4eacc" opacity="0.8" />
          <ellipse cx="620" cy="180" rx="40" ry="30" fill="#d4eacc" opacity="0.8" />
          <ellipse cx="130" cy="450" rx="50" ry="35" fill="#d4eacc" opacity="0.7" />
          <ellipse cx="680" cy="420" rx="45" ry="30" fill="#d4eacc" opacity="0.7" />
          <rect x="450" y="340" width="80" height="60" rx="8" fill="#d4eacc" opacity="0.6" />

          {/* Water bodies */}
          {MAP_PATHS.water.map((d, i) => (
            <path key={i} d={d} stroke="#9fcfe8" strokeWidth="8" fill="none" opacity="0.7" strokeLinecap="round" />
          ))}

          {/* Secondary roads */}
          {MAP_PATHS.secondaryRoads.map((d, i) => (
            <path key={i} d={d} stroke="#fff" strokeWidth="1.5" fill="none" opacity="0.7" />
          ))}

          {/* Main roads */}
          {MAP_PATHS.mainRoads.map((d, i) => (
            <path key={i} d={d} stroke="#fff" strokeWidth="3" fill="none" opacity="0.9" />
          ))}

          {/* Highway ring road */}
          <ellipse cx="400" cy="300" rx="280" ry="200" stroke="#f0c060" strokeWidth="4" fill="none" opacity="0.5" strokeDasharray="8,4" />
          <ellipse cx="400" cy="300" rx="160" ry="110" stroke="#f0c060" strokeWidth="3" fill="none" opacity="0.4" strokeDasharray="6,3" />

          {/* City labels */}
          <text x="370" y="115" fontSize="13" fontWeight="700" fill="#374151" fontFamily="Inter, sans-serif" textAnchor="middle">New Delhi</text>
          <text x="235" y="395" fontSize="11" fontWeight="600" fill="#4B5563" fontFamily="Inter, sans-serif" textAnchor="middle">Gurugram</text>
          <text x="580" y="455" fontSize="10" fontWeight="500" fill="#6B7280" fontFamily="Inter, sans-serif" textAnchor="middle">Faridabad</text>
          <text x="120" y="180" fontSize="10" fontWeight="500" fill="#6B7280" fontFamily="Inter, sans-serif" textAnchor="middle">Bahadurgarh</text>
          <text x="680" y="160" fontSize="10" fontWeight="500" fill="#6B7280" fontFamily="Inter, sans-serif" textAnchor="middle">Noida</text>
          <text x="200" y="480" fontSize="9" fontWeight="500" fill="#6B7280" fontFamily="Inter, sans-serif" textAnchor="middle">Manesar</text>

          {/* Airport icon */}
          <text x="205" y="165" fontSize="12" textAnchor="middle">✈️</text>
          <text x="205" y="178" fontSize="7" fill="#6B7280" textAnchor="middle" fontFamily="Inter, sans-serif">IGI Airport</text>
        </svg>
      </div>

      {/* Price Bubbles */}
      <div className="absolute inset-0">
        {listings.map((listing) => {
          const { x, y } = latLngToPercent(listing.location.lat, listing.location.lng);
          return (
            <PriceBubble
              key={listing.id}
              listing={listing}
              x={x}
              y={y}
              isHovered={hoveredListingId === listing.id}
              onHover={onHover || (() => {})}
            />
          );
        })}
      </div>

      {/* Map controls */}
      <div className="absolute right-4 bottom-20 flex flex-col gap-1" role="group" aria-label="Map controls">
        <button
          onClick={handleZoomIn}
          aria-label="Zoom in"
          disabled={zoom >= 2}
          className="w-9 h-9 bg-white rounded-lg shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 disabled:opacity-40 border border-gray-200 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={handleZoomOut}
          aria-label="Zoom out"
          disabled={zoom <= 0.5}
          className="w-9 h-9 bg-white rounded-lg shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 disabled:opacity-40 border border-gray-200 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => setIsFullscreen((f) => !f)}
          aria-label={isFullscreen ? 'Exit fullscreen map' : 'View map fullscreen'}
          className="w-9 h-9 bg-white rounded-lg shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 border border-gray-200 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>

      {/* Map attribution */}
      <div className="absolute bottom-2 left-2 text-[10px] text-gray-500 bg-white/80 px-1.5 py-0.5 rounded">
        Map data © Airbnb V2 Demo
      </div>

      {/* Close fullscreen */}
      {isFullscreen && (
        <button
          onClick={() => setIsFullscreen(false)}
          className="absolute top-4 right-4 px-4 py-2 bg-white rounded-full shadow-md text-sm font-medium text-gray-700 hover:bg-gray-50 border border-gray-200 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
        >
          Close map
        </button>
      )}
    </div>
  );
}
