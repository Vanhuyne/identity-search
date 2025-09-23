import React, { useState, useRef, useEffect } from "react";
import { Loader, Search } from "lucide-react";
import { SearchBoxProps } from "../types";
import SearchHistory from "./SearchHistory";
import { useSearchHistory } from "../hooks/useSearchHistory";

// SearchBox Component
const SearchBox: React.FC<SearchBoxProps> = ({
  onSearch,
  isLoading = false,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<HTMLDivElement>(null);

  const {
    searchHistory,
    addToHistory,
    clearHistory,
    removeFromHistory
  } = useSearchHistory();

  const handleSubmit = (): void => {
    if (searchTerm.trim()) {
      onSearch(searchTerm.trim());
      addToHistory(searchTerm.trim());
      setShowHistory(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent): void => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const handleSelectHistory = (term: string): void => {
    setSearchTerm(term);
    onSearch(term);
    setShowHistory(false);
  };

  // Handle clicks outside the history dropdown to close it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        historyRef.current &&
        !historyRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowHistory(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="grid place-items-center mb-2 w-full">
      <div className="relative w-full max-w-2xl">
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={handleKeyPress}
          onFocus={() => setShowHistory(true)}
          placeholder="Ethereum, ENS, Farcaster, Lens or Web3 domains..."
          className="w-full px-4 py-3 pr-12 text-base border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none bg-white shadow-sm"
          disabled={isLoading}
        />
        <button
          onClick={handleSubmit}
          disabled={isLoading || !searchTerm.trim()}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <Loader className="w-6 h-6 text-gray-400 animate-spin" />
          ) : (
            <Search className="w-6 h-6 text-gray-400" />
          )}
        </button>

        {/* Search History Dropdown */}
        {showHistory && searchHistory.length > 0 && (
          <div ref={historyRef} className="absolute z-20 w-full">
            <SearchHistory
              history={searchHistory}
              onSelectItem={handleSelectHistory}
              onRemoveItem={removeFromHistory}
              onClearAll={clearHistory}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBox;
