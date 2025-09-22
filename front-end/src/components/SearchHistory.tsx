import React from 'react';
import { Clock, X } from 'lucide-react';

interface SearchHistoryProps {
  history: string[];
  onSelectItem: (term: string) => void;
  onRemoveItem: (term: string) => void;
  onClearAll: () => void;
}

const SearchHistory: React.FC<SearchHistoryProps> = ({ 
  history, 
  onSelectItem, 
  onRemoveItem,
  onClearAll
}) => {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-xl border border-gray-200 shadow-md p-3 mt-1">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center text-gray-500 text-sm">
          <Clock className="w-4 h-4 mr-2" />
          <span>Recent searches</span>
        </div>
        {history.length > 0 && (
          <button 
            onClick={onClearAll}
            className="text-xs text-blue-600 hover:text-blue-800"
          >
            Clear all
          </button>
        )}
      </div>
      
      <div className="space-y-1.5">
        {history.map(term => (
          <div 
            key={term} 
            className="flex items-center justify-between group hover:bg-gray-50 rounded-lg px-3 py-2 cursor-pointer"
          >
            <div 
              className="flex-grow truncate" 
              onClick={() => onSelectItem(term)}
            >
              {term}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveItem(term);
              }}
              className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;