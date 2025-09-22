import { useState, useEffect } from 'react';

const MAX_HISTORY_ITEMS = 5;
const STORAGE_KEY = 'search_history';

export const useSearchHistory = () => {
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  // Load history from localStorage on initial render
  useEffect(() => {
    const savedHistory = localStorage.getItem(STORAGE_KEY);
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to parse search history:', error);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  // Add a new search term to history
  const addToHistory = (term: string) => {
    if (!term.trim()) return;
    
    setSearchHistory(prevHistory => {
      // Remove the term if it already exists to avoid duplicates
      const filteredHistory = prevHistory.filter(item => item !== term);
      
      // Add the new term at the beginning
      const newHistory = [term, ...filteredHistory].slice(0, MAX_HISTORY_ITEMS);
      
      // Save to localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      
      return newHistory;
    });
  };

  // Clear all history
  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSearchHistory([]);
  };

  // Remove a specific item from history
  const removeFromHistory = (term: string) => {
    setSearchHistory(prevHistory => {
      const newHistory = prevHistory.filter(item => item !== term);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
      return newHistory;
    });
  };

  return {
    searchHistory,
    addToHistory,
    clearHistory,
    removeFromHistory
  };
};