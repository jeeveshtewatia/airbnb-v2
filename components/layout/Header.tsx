'use client';

import { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { Globe, Menu, Search, User, MapPin, Calendar, Users, X, Moon, Sun } from 'lucide-react';
import { useSearchStore } from '@/store/searchStore';
import { cn } from '@/lib/utils';

const LOCATION_SUGGESTIONS = [
  { label: 'Gurugram, India', icon: '🌆' },
  { label: 'New Delhi, India', icon: '🏛️' },
  { label: 'Noida, India', icon: '🏙️' },
  { label: 'Mumbai, India', icon: '🌊' },
  { label: 'Bengaluru, India', icon: '🌿' },
  { label: 'Manesar, India', icon: '🌾' },
  { label: 'Faridabad, India', icon: '🏭' },
  { label: 'Alwar, India', icon: '⛰️' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [locationInput, setLocationInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeField, setActiveField] = useState<'location' | 'dates' | 'guests' | null>(null);
  const { filters, hasSearched, submitSearch } = useSearchStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Hydration safety for theme toggle
  useEffect(() => setMounted(true), []);

  // Sync input if store already has a location (e.g. after first search)
  useEffect(() => {
    if (filters.location) setLocationInput(filters.location);
  }, [filters.location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
        setActiveField(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filteredSuggestions = locationInput.trim()
    ? LOCATION_SUGGESTIONS.filter((s) =>
        s.label.toLowerCase().includes(locationInput.toLowerCase())
      )
    : LOCATION_SUGGESTIONS;

  const handleSelectLocation = (label: string) => {
    setLocationInput(label);
    setShowSuggestions(false);
    setActiveField(null);
    submitSearch(label);
  };

  const handleSearchSubmit = () => {
    const loc = locationInput.trim();
    if (loc) {
      submitSearch(loc);
      setShowSuggestions(false);
      setActiveField(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearchSubmit();
    if (e.key === 'Escape') {
      setShowSuggestions(false);
      setActiveField(null);
    }
  };

  const displayLocation = hasSearched && filters.location ? filters.location : '';

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full bg-white transition-shadow duration-200',
        scrolled ? 'shadow-[0_1px_0_rgba(0,0,0,0.08)]' : 'shadow-none'
      )}
      role="banner"
    >
      <div className="mx-auto max-w-[1400px] px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href="/"
          aria-label="Airbnb home"
          className="flex-shrink-0 flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#FF385C] rounded"
        >
          <svg viewBox="0 0 32 32" className="w-8 h-8 text-[#FF385C]" fill="currentColor" aria-hidden="true">
            <path d="M16 1C7.716 1 1 7.716 1 16s6.716 15 15 15 15-6.716 15-15S24.284 1 16 1zm0 1.5C23.456 2.5 29.5 8.544 29.5 16S23.456 29.5 16 29.5 2.5 23.456 2.5 16 8.544 2.5 16 2.5zm0 4.5c-3.314 0-6 2.686-6 6 0 5.25 6 12 6 12s6-6.75 6-12c0-3.314-2.686-6-6-6zm0 1.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 1.5a3 3 0 100 6 3 3 0 000-6z" />
          </svg>
          <span className="hidden lg:block text-[#FF385C] font-bold text-xl tracking-tight">airbnb</span>
        </a>

        {/* Unified Search Bar — Desktop */}
        <div className="hidden md:flex flex-1 max-w-2xl relative">
          <div
            className={cn(
              'flex w-full items-center border rounded-full bg-white divide-x divide-gray-200 transition-shadow duration-200',
              activeField ? 'border-gray-300 shadow-lg' : 'border-gray-200 shadow-sm hover:shadow-md'
            )}
          >
            {/* Where — div wrapper to avoid nested button */}
            <div className="flex-1 relative">
              <div
                className={cn(
                  'w-full flex items-center gap-2 px-5 py-3 rounded-l-full transition-colors cursor-pointer',
                  activeField === 'location' ? 'bg-white' : 'hover:bg-gray-50'
                )}
                onClick={() => {
                  setActiveField('location');
                  setShowSuggestions(true);
                  setTimeout(() => inputRef.current?.focus(), 50);
                }}
                role="button"
                tabIndex={0}
                aria-label="Search location"
                aria-expanded={activeField === 'location'}
                aria-haspopup="listbox"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setActiveField('location');
                    setShowSuggestions(true);
                    setTimeout(() => inputRef.current?.focus(), 50);
                  }
                }}
              >
                <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-gray-800 leading-none mb-0.5">Where</p>
                  {activeField === 'location' ? (
                    <input
                      ref={inputRef}
                      value={locationInput}
                      onChange={(e) => {
                        setLocationInput(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onKeyDown={handleKeyDown}
                      onClick={(e) => e.stopPropagation()}
                      placeholder="Search destinations"
                      className="text-sm text-gray-700 bg-transparent outline-none w-full truncate placeholder:text-gray-400"
                      aria-autocomplete="list"
                      aria-controls="location-suggestions"
                    />
                  ) : (
                    <p className="text-sm text-gray-500 truncate max-w-[140px]">
                      {displayLocation || 'Search destinations'}
                    </p>
                  )}
                </div>
                {locationInput && activeField === 'location' && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLocationInput('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear location"
                    className="ml-1 w-5 h-5 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 flex-shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF385C]"
                  >
                    <X className="w-3 h-3 text-gray-600" />
                  </button>
                )}
              </div>

              {/* Location suggestions dropdown */}
              {showSuggestions && activeField === 'location' && (
                <div
                  ref={dropdownRef}
                  id="location-suggestions"
                  role="listbox"
                  aria-label="Location suggestions"
                  className="absolute top-[calc(100%+8px)] left-0 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 z-50 animate-fade-in"
                >
                  {filteredSuggestions.length === 0 ? (
                    <p className="px-4 py-3 text-sm text-gray-500">No destinations found</p>
                  ) : (
                    <>
                      <p className="px-4 pt-2 pb-1 text-xs font-semibold text-gray-400 uppercase tracking-wide">
                        {locationInput ? 'Matching destinations' : 'Popular destinations'}
                      </p>
                      {filteredSuggestions.map((s) => (
                        <button
                          type="button"
                          key={s.label}
                          role="option"
                          aria-selected={locationInput === s.label}
                          onClick={() => handleSelectLocation(s.label)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-[-2px]"
                        >
                          <span className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-xl text-lg flex-shrink-0">
                            {s.icon}
                          </span>
                          <span className="text-sm font-medium text-gray-800">{s.label}</span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* When */}
            <button
              className={cn(
                'flex items-center gap-2 px-5 py-3 transition-colors',
                activeField === 'dates' ? 'bg-white' : 'hover:bg-gray-50'
              )}
              onClick={() => setActiveField(activeField === 'dates' ? null : 'dates')}
              aria-label="Select dates"
            >
              <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <div className="text-left">
                <p className="text-xs font-semibold text-gray-800 leading-none mb-0.5">When</p>
                <p className="text-sm text-gray-500 whitespace-nowrap">
                  {filters.checkIn && filters.checkOut
                    ? `${filters.checkIn.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${filters.checkOut.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`
                    : 'Any week'}
                </p>
              </div>
            </button>

            {/* Who + Search btn */}
            <div className="flex items-center">
              <button
                className={cn(
                  'flex items-center gap-2 px-5 py-3 transition-colors',
                  activeField === 'guests' ? 'bg-white' : 'hover:bg-gray-50'
                )}
                onClick={() => setActiveField(activeField === 'guests' ? null : 'guests')}
                aria-label="Select guests"
              >
                <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-xs font-semibold text-gray-800 leading-none mb-0.5">Who</p>
                  <p className="text-sm text-gray-500 whitespace-nowrap">
                    {filters.guests > 1 ? `${filters.guests} guests` : 'Add guests'}
                  </p>
                </div>
              </button>
              <button
                onClick={handleSearchSubmit}
                className="m-1.5 w-10 h-10 flex items-center justify-center bg-[#FF385C] hover:bg-[#E31C5F] text-white rounded-full transition-colors flex-shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-2"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile search pill */}
        <button
          onClick={() => {
            setActiveField('location');
            setShowSuggestions(true);
            setTimeout(() => inputRef.current?.focus(), 50);
          }}
          className="md:hidden flex items-center gap-3 px-4 py-3 border border-gray-200 rounded-full shadow-sm hover:shadow-md transition-shadow bg-white"
          aria-label="Open search"
        >
          <Search className="w-4 h-4 text-gray-700" />
          <div className="text-left">
            <p className="text-sm font-semibold text-gray-900">
              {displayLocation || 'Anywhere'}
            </p>
            <p className="text-xs text-gray-500">Any week · Add guests</p>
          </div>
        </button>

        {/* Right actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href="#"
            className="hidden lg:flex items-center px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
          >
            Become a host
          </a>
          <button
            className="w-9 h-9 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
            aria-label="Change language"
          >
            <Globe className="w-5 h-5" />
          </button>
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-9 h-9 flex items-center justify-center text-gray-700 hover:bg-gray-100 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C]"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          )}
          <button
            className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-full hover:shadow-md transition-shadow focus-visible:outline-2 focus-visible:outline-[#FF385C]"
            aria-label="Open user menu"
            aria-haspopup="true"
          >
            <Menu className="w-4 h-4 text-gray-700" />
            <div className="w-7 h-7 bg-gray-500 rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
