import React, { useContext } from 'react';
import { Property } from '../types/property';
import { Star } from 'lucide-react';

// We'll create a simple context for property selection in the card
interface PropertySelectionContextType {
  selectedProperties: Property[];
  toggleProperty: (property: Property) => void;
}

const PropertySelectionContext = React.createContext<PropertySelectionContextType | null>(null);

interface PropertyCardProps {
  property: Property & { propertyType: string };
  showSelection?: boolean;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, showSelection = false }) => {
  const selectionContext = useContext(PropertySelectionContext);
  
  const isSelected = selectionContext?.selectedProperties.some(p => p.id === property.id);
  
  const handleCardClick = () => {
    if (showSelection && selectionContext) {
      selectionContext.toggleProperty(property);
    }
  };

  return (
    <div 
      className={`bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        showSelection && isSelected ? 'ring-2 ring-amber-500 border-amber-500 transform scale-105' : ''
      }`}
      onClick={handleCardClick}
    >
      <div className="relative">
        <img 
          src={property.images[0] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"} 
          alt={property.title} 
          className="w-full h-56 object-cover"
        />
        <div className="absolute top-4 right-4 bg-amber-600 text-white text-sm font-bold px-3 py-1 rounded-full">
          {property.propertyType}
        </div>
        {showSelection && (
          <div className="absolute top-4 left-4">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
              isSelected ? 'bg-amber-600' : 'bg-white bg-opacity-70'
            }`}>
              {isSelected && <Star className="w-4 h-4 text-white fill-current" />}
            </div>
          </div>
        )}
        <div className="absolute bottom-4 left-4 bg-white bg-opacity-90 text-gray-900 font-bold px-3 py-1 rounded-full">
          ${property.price.toLocaleString()}
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
        <p className="text-gray-600 mb-3 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {property.location}
        </p>
        
        <div className="flex justify-between border-t border-gray-100 pt-3 mt-3">
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span>{property.bedrooms} bed</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
            </svg>
            <span>{property.bathrooms} bath</span>
          </div>
          
          <div className="flex items-center text-gray-600">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11.707 4.707a1 1 0 00-1.414-1.414L10 9.586 8.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>{property.area.toLocaleString()} sqft</span>
          </div>
        </div>
        
        <div className="mt-4">
          <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
export { PropertySelectionContext };