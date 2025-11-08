import React, { createContext, useState, useContext, ReactNode } from 'react';
import { SearchFilters, SearchContextType } from '../types/search';

const defaultFilters: SearchFilters = {
  location: '',
  minPrice: 100000,
  maxPrice: 10000000,
  bedrooms: null,
  bathrooms: null,
  propertyTypes: [],
  amenities: [],
  sortBy: 'newest',
};

const PropertySearchContext = createContext<SearchContextType | undefined>(undefined);

export const PropertySearchProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [filters, setFilters] = useState<SearchFilters>(defaultFilters);

  const updateFilter = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const value: SearchContextType = {
    filters,
    setFilters,
    updateFilter,
    resetFilters,
  };

  return (
    <PropertySearchContext.Provider value={value}>
      {children}
    </PropertySearchContext.Provider>
  );
};

export const usePropertySearch = (): SearchContextType => {
  const context = useContext(PropertySearchContext);
  if (context === undefined) {
    throw new Error('usePropertySearch must be used within a PropertySearchProvider');
  }
  return context;
};