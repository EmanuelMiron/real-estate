import React, { useState, useMemo } from 'react';
import { usePropertySearch } from './PropertySearchContext';
import { mockProperties } from '../data/mockProperties';
import PropertyCard from './PropertyCard';
import PriceRangeSlider from './PriceRangeSlider';
import Pagination from './Pagination';
import SaveSearch from './SaveSearch';
import ShareSearch from './ShareSearch';
import SavedSearches from './SavedSearches';

const PropertySearch: React.FC = () => {
  const { filters, updateFilter } = usePropertySearch();
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const propertiesPerPage = 6;

  // Property types for checkboxes
  const propertyTypes = ['House', 'Condo', 'Villa', 'Townhouse', 'Land'];
  
  // Amenities for checkboxes
  const amenities = ['Pool', 'Garage', 'Garden', 'Gym', 'Ocean View', 'Mountain View', 'Wine Cellar'];

  // Bedroom and bathroom options
  const bedroomOptions = [1, 2, 3, 4, 5, 6, '6+'];
  const bathroomOptions = [1, 2, 3, 4, 5, 6, '6+'];

  // Sort options
  const sortOptions = [
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest' },
  ];

  // Filter properties based on search criteria using useMemo for performance
  const filteredProperties = useMemo(() => {    
    let result = [...mockProperties];
    
    // Location filter
    if (filters.location) {
      result = result.filter(property => 
        property.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    
    // Price filter
    result = result.filter(property => 
      property.price >= filters.minPrice && property.price <= filters.maxPrice
    );
    
    // Bedroom filter
    if (filters.bedrooms !== null) {
      result = result.filter(property => 
        filters.bedrooms === 6 
          ? property.bedrooms >= 6 
          : property.bedrooms === filters.bedrooms
      );
    }
    
    // Bathroom filter
    if (filters.bathrooms !== null) {
      result = result.filter(property => 
        filters.bathrooms === 6 
          ? property.bathrooms >= 6 
          : property.bathrooms === filters.bathrooms
      );
    }
    
    // Property type filter
    if (filters.propertyTypes.length > 0) {
      result = result.filter(property => 
        filters.propertyTypes.includes(property.propertyType)
      );
    }
    
    // Amenities filter
    if (filters.amenities.length > 0) {
      result = result.filter(property => 
        filters.amenities.every(amenity => property.features.includes(amenity))
      );
    }
    
    // Sort results
    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        // For mock data, we'll sort by ID as a proxy for newest
        result.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
    }
    
    return result;
  }, [filters]);

  // Get current properties for pagination
  const currentProperties = useMemo(() => {
    const indexOfLastProperty = currentPage * propertiesPerPage;
    const indexOfFirstProperty = indexOfLastProperty - propertiesPerPage;
    return filteredProperties.slice(indexOfFirstProperty, indexOfLastProperty);
  }, [filteredProperties, currentPage, propertiesPerPage]);

  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);

  // Handle location search
  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFilter('location', e.target.value);
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Handle property type checkbox change
  const handlePropertyTypeChange = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter(t => t !== type)
      : [...filters.propertyTypes, type];
    updateFilter('propertyTypes', newTypes);
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Handle amenities checkbox change
  const handleAmenityChange = (amenity: string) => {
    const newAmenities = filters.amenities.includes(amenity)
      ? filters.amenities.filter(a => a !== amenity)
      : [...filters.amenities, amenity];
    updateFilter('amenities', newAmenities);
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Handle bedroom selection
  const handleBedroomChange = (bedrooms: number | string) => {
    updateFilter('bedrooms', bedrooms === '6+' ? 6 : Number(bedrooms));
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Handle bathroom selection
  const handleBathroomChange = (bathrooms: number | string) => {
    updateFilter('bathrooms', bathrooms === '6+' ? 6 : Number(bathrooms));
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Handle sort change
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateFilter('sortBy', e.target.value as 'price-asc' | 'price-desc' | 'newest');
    setCurrentPage(1); // Reset to first page when filters change
  };

  // Reset all filters
  const handleResetFilters = () => {
    updateFilter('location', '');
    updateFilter('minPrice', 100000);
    updateFilter('maxPrice', 10000000);
    updateFilter('bedrooms', null);
    updateFilter('bathrooms', null);
    updateFilter('propertyTypes', []);
    updateFilter('amenities', []);
    updateFilter('sortBy', 'newest');
    setCurrentPage(1); // Reset to first page
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Luxury Property Search</h1>
        <p className="text-lg text-gray-600">Find your dream property from our exclusive collection</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar - Hidden on mobile by default */}
        <div className={`lg:w-1/4 ${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Filters</h2>
              <button 
                onClick={handleResetFilters}
                className="text-sm text-amber-600 hover:text-amber-700 font-medium"
              >
                Reset All
              </button>
            </div>

            {/* Location Search */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <input
                type="text"
                value={filters.location}
                onChange={handleLocationChange}
                placeholder="Enter city, state, or zip"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Price Range: ${filters.minPrice.toLocaleString()} - ${filters.maxPrice.toLocaleString()}
              </label>
              <PriceRangeSlider />
            </div>

            {/* Bedrooms */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Bedrooms</label>
              <div className="grid grid-cols-4 gap-2">
                {bedroomOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => handleBedroomChange(option)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      filters.bedrooms === (option === '6+' ? 6 : option)
                        ? 'bg-amber-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Bathrooms */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Bathrooms</label>
              <div className="grid grid-cols-4 gap-2">
                {bathroomOptions.map(option => (
                  <button
                    key={option}
                    onClick={() => handleBathroomChange(option)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                      filters.bathrooms === (option === '6+' ? 6 : option)
                        ? 'bg-amber-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Property Types */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Property Type</label>
              <div className="space-y-2">
                {propertyTypes.map(type => (
                  <div key={type} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`type-${type}`}
                      checked={filters.propertyTypes.includes(type)}
                      onChange={() => handlePropertyTypeChange(type)}
                      className="h-4 w-4 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
                    />
                    <label htmlFor={`type-${type}`} className="ml-2 text-sm text-gray-700">
                      {type}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Amenities</label>
              <div className="space-y-2">
                {amenities.map(amenity => (
                  <div key={amenity} className="flex items-center">
                    <input
                      type="checkbox"
                      id={`amenity-${amenity}`}
                      checked={filters.amenities.includes(amenity)}
                      onChange={() => handleAmenityChange(amenity)}
                      className="h-4 w-4 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
                    />
                    <label htmlFor={`amenity-${amenity}`} className="ml-2 text-sm text-gray-700">
                      {amenity}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:w-3/4">
          {/* Mobile filter toggle */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="w-full flex justify-between items-center py-3 px-4 bg-white rounded-lg shadow border border-gray-200"
            >
              <span className="font-medium text-gray-900">Filters</span>
              <svg 
                className={`w-5 h-5 text-gray-500 transform transition-transform ${showMobileFilters ? 'rotate-180' : ''}`}
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Results Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 bg-white rounded-lg shadow-sm p-4">
            <div>
              <p className="text-gray-600">
                {filteredProperties.length} properties found
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex items-center flex-wrap">
              <label htmlFor="sort" className="mr-2 text-gray-700 whitespace-nowrap">Sort by:</label>
              <select
                id="sort"
                value={filters.sortBy}
                onChange={handleSortChange}
                className="border border-gray-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 mr-2"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              
              <SavedSearches />
              
              <SaveSearch filters={filters} onSave={(name, savedFilters) => {
                // In a real app, you would save this to localStorage or a database
                console.log('Saving search:', name, savedFilters);
                alert(`Search "${name}" saved successfully!`);
              }} />
              
              <ShareSearch filters={filters} />
            </div>
          </div>

          {/* Results */}
          {filteredProperties.length === 0 ? (
            <div className="bg-white rounded-xl shadow-lg p-12 text-center">
              <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-4 text-xl font-medium text-gray-900">No properties found</h3>
              <p className="mt-2 text-gray-500">
                Try adjusting your filters to find more properties.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentProperties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              {totalPages > 1 && (
                <Pagination 
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertySearch;