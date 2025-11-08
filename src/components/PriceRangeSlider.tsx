import React, { useState, useEffect } from 'react';
import { usePropertySearch } from './PropertySearchContext';

const PriceRangeSlider: React.FC = () => {
  const { filters, updateFilter } = usePropertySearch();
  const [minValue, setMinValue] = useState(filters.minPrice);
  const [maxValue, setMaxValue] = useState(filters.maxPrice);
  const [isDragging, setIsDragging] = useState<string | null>(null);

  // Update local state when filters change
  useEffect(() => {
    setMinValue(filters.minPrice);
    setMaxValue(filters.maxPrice);
  }, [filters.minPrice, filters.maxPrice]);

  // Handle mouse events for dragging
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const slider = document.getElementById('price-slider');
      if (!slider) return;
      
      const rect = slider.getBoundingClientRect();
      const percent = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
      const value = Math.round(percent * (10000000 - 100000) + 100000);
      
      if (isDragging === 'min') {
        setMinValue(Math.min(value, maxValue - 50000));
      } else if (isDragging === 'max') {
        setMaxValue(Math.max(value, minValue + 50000));
      }
    };

    const handleMouseUp = () => {
      if (isDragging) {
        updateFilter('minPrice', minValue);
        updateFilter('maxPrice', maxValue);
        setIsDragging(null);
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, minValue, maxValue, updateFilter]);

  const handleMinDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging('min');
  };

  const handleMaxDragStart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging('max');
  };

  // Calculate positions for the thumbs
  const minPercent = ((minValue - 100000) / (10000000 - 100000)) * 100;
  const maxPercent = ((maxValue - 100000) / (10000000 - 100000)) * 100;

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-sm text-gray-600">
        <span>${minValue.toLocaleString()}</span>
        <span>${maxValue.toLocaleString()}</span>
      </div>
      
      <div 
        id="price-slider"
        className="relative h-2 bg-gray-200 rounded-full"
      >
        {/* Track */}
        <div 
          className="absolute h-full bg-amber-600 rounded-full"
          style={{ 
            left: `${minPercent}%`, 
            width: `${maxPercent - minPercent}%` 
          }}
        ></div>
        
        {/* Min thumb */}
        <div
          className={`absolute top-1/2 w-5 h-5 bg-amber-600 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
            isDragging === 'min' ? 'ring-4 ring-amber-300 scale-110' : 'ring-2 ring-white'
          }`}
          style={{ left: `${minPercent}%` }}
          onMouseDown={handleMinDragStart}
          aria-label="Minimum price"
          role="slider"
          aria-valuemin={100000}
          aria-valuemax={10000000}
          aria-valuenow={minValue}
        ></div>
        
        {/* Max thumb */}
        <div
          className={`absolute top-1/2 w-5 h-5 bg-amber-600 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
            isDragging === 'max' ? 'ring-4 ring-amber-300 scale-110' : 'ring-2 ring-white'
          }`}
          style={{ left: `${maxPercent}%` }}
          onMouseDown={handleMaxDragStart}
          aria-label="Maximum price"
          role="slider"
          aria-valuemin={100000}
          aria-valuemax={10000000}
          aria-valuenow={maxValue}
        ></div>
      </div>
    </div>
  );
};

export default PriceRangeSlider;