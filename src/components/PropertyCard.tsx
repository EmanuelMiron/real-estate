import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Property } from '../types/property';
import { Star, MapPin, Home, Bath, Maximize } from 'lucide-react';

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

  // Choose accent color rotation (yellow, pink, blue)
  const accentColors = ['editorial-yellow', 'editorial-pink', 'editorial-blue'];
  const accentColor = accentColors[property.id % 3];

  return (
    <motion.div
      className={`group editorial-card overflow-hidden transition-all duration-500 hover:editorial-shadow ${
        showSelection && isSelected ? `border-2 border-${accentColor}` : ''
      }`}
      onClick={handleCardClick}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Image container - flat, boxed */}
      <div className="relative overflow-hidden">
        <motion.img
          src={property.images[0] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"}
          alt={property.title}
          className="w-full h-64 object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        />

        {/* Type label - flat color block */}
        <div className={`absolute top-0 right-0 bg-${accentColor} px-4 py-2`}>
          <span className="text-xs text-editorial-charcoal font-light tracking-editorial-wide uppercase">
            {property.propertyType}
          </span>
        </div>

        {/* Selection indicator */}
        {showSelection && (
          <div className="absolute top-4 left-4">
            <div className={`w-7 h-7 border-2 ${
              isSelected ? `bg-${accentColor} border-editorial-charcoal` : 'bg-white border-gray-300'
            } flex items-center justify-center transition-all`}>
              {isSelected && <Star className="w-4 h-4 text-editorial-charcoal" />}
            </div>
          </div>
        )}

        {/* Price tag - clean overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-95 px-4 py-3 border-t border-gray-200">
          <p className="text-2xl font-light text-editorial-charcoal tracking-editorial">
            ${property.price.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Content - generous spacing */}
      <div className="p-6 space-y-4">
        {/* Title - light weight */}
        <h3 className="editorial-subheading text-xl text-editorial-charcoal">
          {property.title}
        </h3>

        {/* Location */}
        <p className="text-editorial-gray-mid flex items-center gap-2 text-sm">
          <MapPin className="w-4 h-4" />
          {property.location}
        </p>

        {/* Property details - clean grid */}
        <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-editorial-gray-mid">
            <Home className="w-4 h-4" />
            <span className="text-sm font-light">{property.bedrooms}</span>
          </div>

          <div className="flex items-center gap-1.5 text-editorial-gray-mid">
            <Bath className="w-4 h-4" />
            <span className="text-sm font-light">{property.bathrooms}</span>
          </div>

          <div className="flex items-center gap-1.5 text-editorial-gray-mid">
            <Maximize className="w-4 h-4" />
            <span className="text-sm font-light">{property.area.toLocaleString()}</span>
          </div>
        </div>

        {/* CTA - minimal flat button */}
        <div className="pt-2">
          <button className="w-full border border-editorial-charcoal text-editorial-charcoal font-light py-3 tracking-editorial transition-all duration-300 hover:bg-editorial-charcoal hover:text-white">
            View Property
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
export { PropertySelectionContext };