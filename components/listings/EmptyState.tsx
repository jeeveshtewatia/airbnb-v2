import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  onReset: () => void;
}

export default function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center animate-fade-in">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
        <SearchX className="w-8 h-8 text-gray-400" />
      </div>
      <h2 className="text-xl font-semibold text-gray-900 mb-2">No exact matches</h2>
      <p className="text-gray-500 max-w-sm mb-6 text-sm leading-relaxed">
        Try adjusting or clearing your filters. We have plenty of homes nearby — just change your search criteria.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-3 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-700 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF385C] focus-visible:outline-offset-2"
      >
        Clear all filters
      </button>
    </div>
  );
}
