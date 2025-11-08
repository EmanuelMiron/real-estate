import React, { useState } from 'react';
import { SearchFilters } from '../types/search';

interface ShareSearchProps {
  filters: SearchFilters;
}

const ShareSearch: React.FC<ShareSearchProps> = ({ filters }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateShareableLink = () => {
    // In a real app, this would be a proper URL with query parameters
    // For this demo, we'll just create a mock URL
    const baseUrl = window.location.origin + window.location.pathname;
    const params = new URLSearchParams();
    
    // Add filters to URL parameters
    if (filters.location) params.set('location', filters.location);
    if (filters.minPrice !== 100000) params.set('minPrice', filters.minPrice.toString());
    if (filters.maxPrice !== 10000000) params.set('maxPrice', filters.maxPrice.toString());
    if (filters.bedrooms !== null) params.set('bedrooms', filters.bedrooms.toString());
    if (filters.bathrooms !== null) params.set('bathrooms', filters.bathrooms.toString());
    if (filters.propertyTypes.length > 0) params.set('propertyTypes', filters.propertyTypes.join(','));
    if (filters.amenities.length > 0) params.set('amenities', filters.amenities.join(','));
    params.set('sortBy', filters.sortBy);
    
    return `${baseUrl}?${params.toString()}`;
  };

  const handleCopyLink = () => {
    const link = generateShareableLink();
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Property Search',
          text: 'Check out these properties I found!',
          url: generateShareableLink(),
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <button
        onClick={handleShare}
        className="ml-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
      >
        Share
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Share Search</h3>
            <p className="text-gray-600 mb-4">
              Share your search results with others using the link below.
            </p>
            <div className="flex">
              <input
                type="text"
                value={generateShareableLink()}
                readOnly
                className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md shadow-sm bg-gray-50 text-gray-500 text-sm"
              />
              <button
                onClick={handleCopyLink}
                className="px-4 py-2 bg-amber-600 text-white rounded-r-md hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ShareSearch;