import React, { useState, createContext, useContext, ReactNode } from 'react';
import { Property } from '../types/property';
import { X, Star, Share2, Download, ChevronDown, ChevronRight } from 'lucide-react';

// Create context for property comparison
interface PropertyComparisonContextType {
  selectedProperties: Property[];
  toggleProperty: (property: Property) => void;
  removeProperty: (id: string) => void;
  clearAll: () => void;
}

const PropertyComparisonContext = createContext<PropertyComparisonContextType | undefined>(undefined);

const usePropertyComparison = () => {
  const context = useContext(PropertyComparisonContext);
  if (context === undefined) {
    throw new Error('usePropertyComparison must be used within a PropertyComparisonProvider');
  }
  return context;
};

interface PropertyComparisonProviderProps {
  children: ReactNode;
}

const PropertyComparisonProvider: React.FC<PropertyComparisonProviderProps> = ({ children }) => {
  const [selectedProperties, setSelectedProperties] = useState<Property[]>([]);

  const toggleProperty = (property: Property) => {
    if (selectedProperties.some(p => p.id === property.id)) {
      setSelectedProperties(selectedProperties.filter(p => p.id !== property.id));
    } else if (selectedProperties.length < 4) {
      setSelectedProperties([...selectedProperties, property]);
    }
  };

  const removeProperty = (id: string) => {
    setSelectedProperties(selectedProperties.filter(property => property.id !== id));
  };

  const clearAll = () => {
    setSelectedProperties([]);
  };

  return (
    <PropertyComparisonContext.Provider value={{ selectedProperties, toggleProperty, removeProperty, clearAll }}>
      {children}
    </PropertyComparisonContext.Provider>
  );
};

interface PropertyComparisonToolProps {
  properties: Property[];
}

const PropertyComparisonTool: React.FC<PropertyComparisonToolProps> = ({ properties }) => {
  const [showComparison, setShowComparison] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    basic: true,
    interior: true,
    exterior: true,
    amenities: true,
    financial: true
  });

  const { selectedProperties, toggleProperty, removeProperty, clearAll } = usePropertyComparison();

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatArea = (area: number) => {
    return `${area.toLocaleString()} sq ft`;
  };

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  // Find max values for color coding
  const getMaxValues = () => {
    if (selectedProperties.length === 0) return {
      price: 0,
      bedrooms: 0,
      bathrooms: 0,
      area: 0,
    };
    
    return {
      price: Math.max(...selectedProperties.map(p => p.price)),
      bedrooms: Math.max(...selectedProperties.map(p => p.bedrooms)),
      bathrooms: Math.max(...selectedProperties.map(p => p.bathrooms)),
      area: Math.max(...selectedProperties.map(p => p.area)),
    };
  };

  const maxValues = getMaxValues();

  // Function to determine if a value is the best in its category
  const isBestValue = (value: number, maxValue: number, isHigherBetter: boolean = true) => {
    if (isHigherBetter) {
      return value === maxValue;
    } else {
      return value === Math.min(...selectedProperties.map(p => p.price));
    }
  };

  // Function to get color coding class
  const getValueClass = (value: number, maxValue: number, isHigherBetter: boolean = true) => {
    if (selectedProperties.length < 2) return '';
    
    if (isBestValue(value, maxValue, isHigherBetter)) {
      return isHigherBetter ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
    }
    return '';
  };

  const saveComparison = () => {
    // In a real app, this would save to localStorage or a backend
    alert('Comparison saved successfully!');
  };

  const shareComparison = () => {
    // In a real app, this would generate a shareable link
    if (navigator.share) {
      navigator.share({
        title: 'Property Comparison',
        text: `Check out this property comparison: ${selectedProperties.map(p => p.title).join(', ')}`,
      }).catch(console.error);
    } else {
      // Fallback for browsers that don't support Web Share API
      alert('Share functionality not supported in your browser. Copy the URL to share.');
    }
  };

  const printComparison = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Compare Properties</h2>
        {selectedProperties.length > 0 && (
          <button 
            onClick={clearAll}
            className="text-sm text-red-500 hover:text-red-700 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Property Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {properties.map((property) => (
          <div 
            key={property.id}
            className={`border rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
              selectedProperties.some(p => p.id === property.id)
                ? 'ring-2 ring-amber-500 border-amber-500 transform scale-105 shadow-lg'
                : 'border-gray-200 hover:border-amber-300 hover:shadow-md'
            }`}
            onClick={() => toggleProperty(property)}
          >
            <div className="relative">
              <img 
                src={property.images[0] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"} 
                alt={property.title} 
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-2 right-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  selectedProperties.some(p => p.id === property.id)
                    ? 'bg-amber-600'
                    : 'bg-white bg-opacity-70'
                }`}>
                  {selectedProperties.some(p => p.id === property.id) && (
                    <Star className="w-4 h-4 text-white fill-current" />
                  )}
                </div>
              </div>
              <div className="absolute bottom-2 left-2 bg-amber-600 text-white text-xs font-bold px-2 py-1 rounded">
                {property.propertyType}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg text-gray-800 truncate">{property.title}</h3>
              <p className="text-gray-600 text-sm truncate">{property.location}</p>
              <div className="mt-2 flex justify-between items-center">
                <span className="text-xl font-bold text-amber-600">{formatPrice(property.price)}</span>
                <span className="text-sm text-gray-500">{formatArea(property.area)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Controls */}
      {selectedProperties.length > 0 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-amber-50 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <span className="text-gray-700 mr-2">Selected:</span>
            <div className="flex flex-wrap gap-2">
              {selectedProperties.map(property => (
                <div key={property.id} className="flex items-center bg-white px-3 py-1 rounded-full text-sm shadow-sm">
                  <span className="truncate max-w-[100px]">{property.title}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeProperty(property.id);
                    }}
                    className="ml-2 text-gray-500 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowComparison(!showComparison)}
              disabled={selectedProperties.length < 2}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center ${
                selectedProperties.length >= 2
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {showComparison ? 'Hide Comparison' : 'Compare Properties'}
            </button>
            {showComparison && selectedProperties.length >= 2 && (
              <>
                <button
                  onClick={saveComparison}
                  className="px-4 py-2 rounded-lg font-medium transition-colors bg-white text-amber-600 border border-amber-600 hover:bg-amber-50 flex items-center"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Save
                </button>
                <button
                  onClick={shareComparison}
                  className="px-4 py-2 rounded-lg font-medium transition-colors bg-white text-amber-600 border border-amber-600 hover:bg-amber-50 flex items-center"
                >
                  <Share2 className="w-4 h-4 mr-1" />
                  Share
                </button>
                <button
                  onClick={printComparison}
                  className="px-4 py-2 rounded-lg font-medium transition-colors bg-white text-amber-600 border border-amber-600 hover:bg-amber-50"
                >
                  Print
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Comparison Table */}
      {showComparison && selectedProperties.length >= 2 && (
        <div className="border border-gray-200 rounded-lg overflow-hidden print:shadow-none">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Feature
                </th>
                {selectedProperties.map(property => (
                  <th key={property.id} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex flex-col items-center">
                      <img 
                        src={property.images[0] || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"} 
                        alt={property.title} 
                        className="w-16 h-16 object-cover rounded-lg mx-auto mb-2 border"
                      />
                      <span className="font-medium text-gray-900 truncate max-w-[120px]">{property.title}</span>
                      <span className="text-gray-500 text-xs truncate max-w-[120px]">{property.location}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {/* Basic Info Section */}
              <tr className="bg-amber-50">
                <td 
                  colSpan={selectedProperties.length + 1} 
                  className="px-6 py-3 text-left font-medium text-amber-800 cursor-pointer"
                  onClick={() => toggleSection('basic')}
                >
                  <div className="flex items-center">
                    {expandedSections.basic ? 
                      <ChevronDown className="w-4 h-4 mr-2" /> : 
                      <ChevronRight className="w-4 h-4 mr-2" />
                    }
                    Basic Information
                  </div>
                </td>
              </tr>
              {expandedSections.basic && (
                <>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Price
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        <span className={`font-semibold px-2 py-1 rounded ${getValueClass(property.price, maxValues.price, false)}`}>
                          {formatPrice(property.price)}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Property Type
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full text-xs font-medium">
                          {property.propertyType}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Area
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        <span className={`px-2 py-1 rounded ${getValueClass(property.area, maxValues.area)}`}>
                          {formatArea(property.area)}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Year Built
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        2020
                      </td>
                    ))}
                  </tr>
                </>
              )}

              {/* Interior Section */}
              <tr className="bg-amber-50">
                <td 
                  colSpan={selectedProperties.length + 1} 
                  className="px-6 py-3 text-left font-medium text-amber-800 cursor-pointer"
                  onClick={() => toggleSection('interior')}
                >
                  <div className="flex items-center">
                    {expandedSections.interior ? 
                      <ChevronDown className="w-4 h-4 mr-2" /> : 
                      <ChevronRight className="w-4 h-4 mr-2" />
                    }
                    Interior Features
                  </div>
                </td>
              </tr>
              {expandedSections.interior && (
                <>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Bedrooms
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        <span className={`px-2 py-1 rounded ${getValueClass(property.bedrooms, maxValues.bedrooms)}`}>
                          {property.bedrooms}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Bathrooms
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        <span className={`px-2 py-1 rounded ${getValueClass(property.bathrooms, maxValues.bathrooms)}`}>
                          {property.bathrooms}
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Flooring
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        Hardwood
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Interior Features
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 text-sm text-gray-500">
                        <div className="flex flex-wrap justify-center gap-1">
                          {property.features.slice(0, 3).map((feature, index) => (
                            <span 
                              key={index} 
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
                            >
                              {feature}
                            </span>
                          ))}
                          {property.features.length > 3 && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                              +{property.features.length - 3} more
                            </span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                </>
              )}

              {/* Exterior Section */}
              <tr className="bg-amber-50">
                <td 
                  colSpan={selectedProperties.length + 1} 
                  className="px-6 py-3 text-left font-medium text-amber-800 cursor-pointer"
                  onClick={() => toggleSection('exterior')}
                >
                  <div className="flex items-center">
                    {expandedSections.exterior ? 
                      <ChevronDown className="w-4 h-4 mr-2" /> : 
                      <ChevronRight className="w-4 h-4 mr-2" />
                    }
                    Exterior Features
                  </div>
                </td>
              </tr>
              {expandedSections.exterior && (
                <>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Lot Size
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {formatNumber(property.area * 3)} sq ft
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Garage
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {property.features.includes('Garage') ? 'Yes' : 'No'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Pool
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {property.features.includes('Pool') ? 'Yes' : 'No'}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Garden
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {property.features.includes('Garden') ? 'Yes' : 'No'}
                      </td>
                    ))}
                  </tr>
                </>
              )}

              {/* Amenities Section */}
              <tr className="bg-amber-50">
                <td 
                  colSpan={selectedProperties.length + 1} 
                  className="px-6 py-3 text-left font-medium text-amber-800 cursor-pointer"
                  onClick={() => toggleSection('amenities')}
                >
                  <div className="flex items-center">
                    {expandedSections.amenities ? 
                      <ChevronDown className="w-4 h-4 mr-2" /> : 
                      <ChevronRight className="w-4 h-4 mr-2" />
                    }
                    Amenities
                  </div>
                </td>
              </tr>
              {expandedSections.amenities && (
                <>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      HVAC
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        Central A/C
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Security
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {property.features.includes('Security') ? 'Yes' : 'No'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Smart Home
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {property.features.includes('Smart Home') ? 'Yes' : 'No'}
                      </td>
                    ))}
                  </tr>
                </>
              )}

              {/* Financial Section */}
              <tr className="bg-amber-50">
                <td 
                  colSpan={selectedProperties.length + 1} 
                  className="px-6 py-3 text-left font-medium text-amber-800 cursor-pointer"
                  onClick={() => toggleSection('financial')}
                >
                  <div className="flex items-center">
                    {expandedSections.financial ? 
                      <ChevronDown className="w-4 h-4 mr-2" /> : 
                      <ChevronRight className="w-4 h-4 mr-2" />
                    }
                    Financial Information
                  </div>
                </td>
              </tr>
              {expandedSections.financial && (
                <>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      HOA Fees
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        $200/month
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Property Tax
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {formatPrice(property.price * 0.012)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      Insurance Estimate
                    </td>
                    {selectedProperties.map(property => (
                      <td key={property.id} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                        {formatPrice(property.price * 0.003)}
                      </td>
                    ))}
                  </tr>
                </>
              )}

              {/* Agent Information */}
              <tr className="bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  Agent
                </td>
                {selectedProperties.map(property => (
                  <td key={property.id} className="px-6 py-4 text-sm text-gray-500 text-center">
                    <div className="font-medium text-gray-900">{property.agent.name}</div>
                    <div className="text-gray-500">{property.agent.phone}</div>
                    <div className="text-gray-500 text-xs">{property.agent.email}</div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {selectedProperties.length > 0 && selectedProperties.length < 2 && showComparison && (
        <div className="text-center py-8 text-gray-500">
          Select at least 2 properties to compare
        </div>
      )}
    </div>
  );
};

export { PropertyComparisonProvider };
export default PropertyComparisonTool;