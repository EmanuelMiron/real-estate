import React from 'react';
import { Property } from '../../types/property';

interface InfoPanelProps {
  property: Property | null;
  onPropertySelect: (property: Property) => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ property, onPropertySelect }) => {
  if (!property) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 h-full">
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-2">Explore the Neighborhood</h3>
          <p className="text-gray-600">Click on a property marker to view details</p>
        </div>
        
        <div className="mt-8">
          <h4 className="font-semibold text-gray-900 mb-4">Neighborhood Insights</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <span className="text-gray-600">Walk Score</span>
              <span className="font-semibold text-amber-600">92/100</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <span className="text-gray-600">Transit Score</span>
              <span className="font-semibold text-amber-600">88/100</span>
            </div>
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
              <span className="text-gray-600">Bike Score</span>
              <span className="font-semibold text-amber-600">75/100</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
      {/* Property Images */}
      <div className="relative h-64">
        <img 
          src={property.images[0]} 
          alt={property.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-lg font-bold">
          ${property.price.toLocaleString()}
        </div>
      </div>
      
      {/* Property Details */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900">{property.title}</h3>
        </div>
        
        <p className="text-gray-600 mb-4">{property.location}</p>
        
        <div className="flex space-x-4 mb-6">
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-gray-700">{property.bedrooms} bed</span>
          </div>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-gray-700">{property.bathrooms} bath</span>
          </div>
          <div className="flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 0h-4m4 0l-5-5" />
            </svg>
            <span className="text-gray-700">{property.area.toLocaleString()} sqft</span>
          </div>
        </div>
        
        <p className="text-gray-700 mb-6 flex-grow">{property.description}</p>
        
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-2">Features</h4>
          <div className="flex flex-wrap gap-2">
            {property.features.map((feature, index) => (
              <span 
                key={index} 
                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mt-auto">
          <button 
            className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 px-4 rounded-lg transition duration-300"
            onClick={() => onPropertySelect(property)}
          >
            View Property Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;