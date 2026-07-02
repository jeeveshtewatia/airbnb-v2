'use client';

import { useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '@/lib/mock-data';
import { useSearchStore } from '@/store/searchStore';
import { Category } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function CategoryTabs() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { filters, setCategory } = useSearchStore();

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 10);
  }, []);

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -240 : 240, behavior: 'smooth' });
    setTimeout(updateScrollState, 350);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      const next = scrollRef.current?.children[index + 1] as HTMLElement;
      next?.focus();
    } else if (e.key === 'ArrowLeft') {
      const prev = scrollRef.current?.children[index - 1] as HTMLElement;
      prev?.focus();
    }
  };

  return (
    <nav
      className="relative border-b border-gray-100 bg-white"
      aria-label="Property categories"
    >
      <div className="mx-auto max-w-[1400px] px-6 py-1 flex items-center gap-2">
        {/* Left arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow z-10 focus-visible:outline-2 focus-visible:outline-[#FF385C]"
            aria-label="Scroll categories left"
          >
            <ChevronLeft className="w-4 h-4 text-gray-700" />
          </button>
        )}

        {/* Scrollable tabs */}
        <div className="relative flex-1 overflow-hidden">
          <div
            ref={scrollRef}
            className="flex gap-1 overflow-x-auto scrollbar-none py-3"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onScroll={updateScrollState}
            role="tablist"
            aria-label="Property type categories"
          >
            {CATEGORIES.map((cat, idx) => {
              const isActive = filters.category === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  onClick={() => setCategory(cat.id as Category)}
                  className={cn(
                    'flex-shrink-0 flex flex-col items-center gap-1.5 px-4 py-2 rounded-xl transition-all duration-150 min-w-[72px] focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-2',
                    isActive
                      ? 'bg-gray-900 text-white shadow-sm'
                      : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  )}
                >
                  <span className="text-xl leading-none" role="img" aria-hidden="true">
                    {cat.icon}
                  </span>
                  <span className="text-xs font-medium whitespace-nowrap leading-none">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow z-10 focus-visible:outline-2 focus-visible:outline-[#FF385C]"
            aria-label="Scroll categories right"
          >
            <ChevronRight className="w-4 h-4 text-gray-700" />
          </button>
        )}
      </div>
    </nav>
  );
}
