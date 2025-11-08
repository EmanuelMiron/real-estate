import React, { useState } from 'react';
import { SearchFilters } from '../types/search';

interface SaveSearchProps {
  filters: SearchFilters;
  onSave: (name: string, filters: SearchFilters) => void;
}

const SaveSearch: React.FC<SaveSearchProps> = ({ filters, onSave }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchName, setSearchName] = useState('');

  const handleSave = () => {
    if (searchName.trim()) {
      // Create a saved search object
      const savedSearch = {
        id: Date.now().toString(),
        name: searchName,
        filters: { ...filters },
        date: new Date().toLocaleDateString()
      };
      
      // Save to localStorage
      const savedSearches = JSON.parse(localStorage.getItem('savedPropertySearches') || '[]');
      savedSearches.push(savedSearch);
      localStorage.setItem('savedPropertySearches', JSON.stringify(savedSearches));
      
      onSave(searchName, { ...filters });
      setSearchName('');
      setIsModalOpen(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="ml-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
      >
        Save Search
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Save Search</h3>
            <p className="text-gray-600 mb-4">
              Save your current search criteria to easily access them later.
            </p>
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Enter search name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-amber-500 focus:border-amber-500"
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!searchName.trim()}
                className={`px-4 py-2 rounded-md text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 ${
                  searchName.trim()
                    ? 'bg-amber-600 hover:bg-amber-700'
                    : 'bg-amber-400 cursor-not-allowed'
                }`}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SaveSearch;