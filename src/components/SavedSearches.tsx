import React, { useState, useEffect } from 'react';
import { SearchFilters } from '../types/search';
import { usePropertySearch } from './PropertySearchContext';

interface SavedSearch {
  id: string;
  name: string;
  filters: SearchFilters;
  date: string;
}

const SavedSearches: React.FC = () => {
  const { updateFilter, resetFilters } = usePropertySearch();
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load saved searches from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('savedPropertySearches');
    if (saved) {
      try {
        setSavedSearches(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse saved searches', e);
      }
    }
  }, []);

  // Save searches to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('savedPropertySearches', JSON.stringify(savedSearches));
  }, [savedSearches]);

  const handleLoadSearch = (filters: SearchFilters) => {
    resetFilters();
    // Apply all filters
    Object.entries(filters).forEach(([key, value]) => {
      updateFilter(key as keyof SearchFilters, value);
    });
    setIsOpen(false);
  };

  const handleDeleteSearch = (id: string) => {
    setSavedSearches(prev => prev.filter(search => search.id !== id));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
      >
        Saved Searches
        {savedSearches.length > 0 && (
          <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
            {savedSearches.length}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Saved Searches</h3>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {savedSearches.length === 0 ? (
              <div className="p-4 text-center text-gray-500">
                No saved searches yet
              </div>
            ) : (
              <ul>
                {savedSearches.map(search => (
                  <li 
                    key={search.id} 
                    className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                  >
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 
                            className="font-medium text-gray-900 cursor-pointer hover:text-amber-600"
                            onClick={() => handleLoadSearch(search.filters)}
                          >
                            {search.name}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1">
                            {search.date}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteSearch(search.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                      <div className="mt-2 flex space-x-2">
                        <button
                          onClick={() => handleLoadSearch(search.filters)}
                          className="text-xs text-amber-600 hover:text-amber-800 font-medium"
                        >
                          Load
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full text-center text-sm text-gray-500 hover:text-gray-700"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedSearches;