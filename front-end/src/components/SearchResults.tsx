import React from 'react';
import { ExternalLink, Loader, AlertCircle } from 'lucide-react';
import { SearchResultsProps } from '../types';

const SearchResults: React.FC<SearchResultsProps> = ({ 
  searchTerm, 
  onClose, 
  results, 
  isLoading, 
  error 
}) => {
  if (!searchTerm) return null;

  return (
    <div className="w-full max-w-2xl mx-auto mt-2 mb-12"> {/* Changed from fixed modal to inline container */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-lg w-full overflow-hidden flex flex-col max-h-[70vh]">
        {/* Header */}
        <div className="py-3 px-4 border-b border-gray-200 sticky top-0 bg-white z-10 flex items-center">
          <div className="flex justify-between items-center w-full">
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-semibold text-gray-800 truncate">
                Results for <span className="font-bold text-blue-600">"{searchTerm}"</span>
              </h3>
            </div>
            <button
              onClick={onClose}
              className="ml-4 flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
        
        {/* Content */}
        <div className="p-4 overflow-y-auto flex-grow max-h-[60vh]">
          {isLoading && (
            <div className="grid place-items-center py-8">
              <Loader className="w-8 h-8 animate-spin text-blue-500" />
              <p className="text-gray-500 mt-2">Searching...</p>
            </div>
          )}

          {error && (
            <div className="grid place-items-center py-8">
              <AlertCircle className="w-8 h-8 text-red-500" />
              <p className="text-red-500 mt-2">{error}</p>
              <button 
                onClick={onClose}
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
              >
                Close
              </button>
            </div>
          )}

          {!isLoading && !error && results.length === 0 && (
            <div className="grid place-items-center py-8">
              <p className="text-gray-500">No results found for "{searchTerm}"</p>
            </div>
          )}

          {!isLoading && !error && results.length > 0 && (
            <div className="grid gap-3">
              {results.map((result, index) => (
                <a 
                  key={`${result.platform}-${result.id}-${index}`}
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="grid grid-cols-[auto_1fr_auto] gap-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 items-center cursor-pointer"
                >
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    {result.avatar ? (
                      <img 
                        src={result.avatar} 
                        alt={result.username || 'Profile'}
                        className="w-10 h-10 rounded-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = `https://ui-avatars.com/api/?name=${result.username || 'User'}&background=random`;
                        }}
                      />
                    ) : (
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {result.username ? result.username.slice(0, 2).toUpperCase() : '??'}
                      </div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="min-w-0 overflow-hidden">
                    <h4 className="font-bold text-gray-900 truncate">{result.username || result.id}</h4>
                    
                    <div className="flex items-center flex-wrap gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs rounded-full whitespace-nowrap">
                        {result.platform}
                      </span>
                      
                      {result.social?.verified && (
                        <span className="text-blue-500 text-xs whitespace-nowrap">
                          ✓ Verified
                        </span>
                      )}
                    </div>

                    {/* Social stats if available */}
                    {result.social && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-gray-600">
                        {result.social.followers !== undefined && (
                          <div className="whitespace-nowrap">Followers: {result.social.followers.toLocaleString()}</div>
                        )}
                        {result.social.following !== undefined && (
                          <div className="whitespace-nowrap">Following: {result.social.following.toLocaleString()}</div>
                        )}
                      </div>
                    )}
                    
                    {/* Sources */}
                    {result.sources && result.sources.length > 0 && (
                      <div className="mt-1">
                        <span className="text-xs text-gray-500 line-clamp-1">
                          Sources: {result.sources.map(source => source.platform).join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Action */}
                  <div className="flex-shrink-0">
                    <ExternalLink className="w-5 h-5 text-gray-400" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;