import React, { useState, useEffect } from 'react';
import MapComponent from './MapComponent';
import SearchBar from './SearchBar';
import InfoPanel from './InfoPanel';
import POICategories from './POICategories';
import { Property, PointOfInterest } from '../../types/property';

// Mock data for properties and points of interest
const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Luxury Penthouse',
    price: 2500000,
    location: '123 Park Avenue, New York, NY',
    bedrooms: 3,
    bathrooms: 3,
    area: 2500,
    description: 'Stunning penthouse with panoramic city views',
    features: ['Balcony', 'Gym', 'Pool'],
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'],
    agent: {
      name: 'John Smith',
      phone: '+1 (555) 123-4567',
      email: 'john.smith@luxuryrealestate.com',
    },
    propertyType: 'Condo',
    coordinates: { lat: 40.785091, lng: -73.968285 }
  },
  {
    id: '2',
    title: 'Modern Townhouse',
    price: 1850000,
    location: '456 Central Park West, New York, NY',
    bedrooms: 4,
    bathrooms: 3.5,
    area: 3200,
    description: 'Contemporary townhouse with private garden',
    features: ['Garden', 'Fireplace', 'Garage'],
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'],
    agent: {
      name: 'Sarah Johnson',
      phone: '+1 (555) 234-5678',
      email: 'sarah.j@luxuryrealestate.com',
    },
    propertyType: 'Townhouse',
    coordinates: { lat: 40.783541, lng: -73.966248 }
  },
  {
    id: '3',
    title: 'Historic Mansion',
    price: 5200000,
    location: '789 Fifth Avenue, New York, NY',
    bedrooms: 6,
    bathrooms: 5,
    area: 6500,
    description: 'Restored historic mansion with original details',
    features: ['Library', 'Wine Cellar', 'Guest House'],
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'],
    agent: {
      name: 'Robert Wilson',
      phone: '+1 (555) 345-6789',
      email: 'robert.w@luxuryrealestate.com',
    },
    propertyType: 'House',
    coordinates: { lat: 40.782031, lng: -73.964185 }
  },
];

const mockPOIs: PointOfInterest[] = [
  // Schools
  { id: 's1', name: 'Elite Elementary School', type: 'school', category: 'elementary', coordinates: { lat: 40.7845, lng: -73.9675 }, rating: 9.5 },
  { id: 's2', name: 'Prestige Middle School', type: 'school', category: 'middle', coordinates: { lat: 40.7830, lng: -73.9650 }, rating: 9.2 },
  { id: 's3', name: 'Academy High School', type: 'school', category: 'high', coordinates: { lat: 40.7815, lng: -73.9625 }, rating: 9.7 },
  
  // Restaurants
  { id: 'r1', name: 'Fine Dining Restaurant', type: 'restaurant', category: 'fine-dining', coordinates: { lat: 40.7855, lng: -73.9690 }, rating: 4.8 },
  { id: 'r2', name: 'Casual Bistro', type: 'restaurant', category: 'casual', coordinates: { lat: 40.7840, lng: -73.9665 }, rating: 4.5 },
  { id: 'r3', name: 'Family Restaurant', type: 'restaurant', category: 'family', coordinates: { lat: 40.7825, lng: -73.9640 }, rating: 4.3 },
  
  // Transit
  { id: 't1', name: 'Central Subway Station', type: 'transit', category: 'subway', coordinates: { lat: 40.7860, lng: -73.9700 }, rating: 4.7 },
  { id: 't2', name: 'Express Bus Stop', type: 'transit', category: 'bus', coordinates: { lat: 40.7835, lng: -73.9670 }, rating: 4.2 },
  
  // Shopping
  { id: 'sh1', name: 'Luxury Boutique', type: 'shopping', category: 'boutique', coordinates: { lat: 40.7850, lng: -73.9680 }, rating: 4.9 },
  { id: 'sh2', name: 'Gourmet Market', type: 'shopping', category: 'grocery', coordinates: { lat: 40.7820, lng: -73.9655 }, rating: 4.6 },
  
  // Parks
  { id: 'p1', name: 'Central Park', type: 'park', category: 'park', coordinates: { lat: 40.7810, lng: -73.9620 }, rating: 4.8 },
  { id: 'p2', name: 'Private Gym', type: 'park', category: 'gym', coordinates: { lat: 40.7845, lng: -73.9660 }, rating: 4.4 },
  
  // Healthcare
  { id: 'h1', name: 'Elite Medical Center', type: 'healthcare', category: 'hospital', coordinates: { lat: 40.7865, lng: -73.9710 }, rating: 4.9 },
  { id: 'h2', name: 'Private Clinic', type: 'healthcare', category: 'clinic', coordinates: { lat: 40.7830, lng: -73.9685 }, rating: 4.7 },
];

const NeighborhoodExplorer: React.FC = () => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedPOIs, setSelectedPOIs] = useState<PointOfInterest[]>(mockPOIs);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [mapCenter, setMapCenter] = useState({ lat: 40.785091, lng: -73.968285 });
  const [zoom, setZoom] = useState(14);
  const [isLoading, setIsLoading] = useState(false);

  // Filter POIs based on active category
  useEffect(() => {
    if (activeCategory === 'all') {
      setSelectedPOIs(mockPOIs);
    } else {
      const filtered = mockPOIs.filter(poi => poi.type === activeCategory);
      setSelectedPOIs(filtered);
    }
  }, [activeCategory]);

  // Handle property selection
  const handlePropertySelect = (property: Property) => {
    setSelectedProperty(property);
    setMapCenter(property.coordinates);
    setZoom(16);
  };

  // Handle map marker click
  const handleMarkerClick = (id: string) => {
    const property = mockProperties.find(p => p.id === id);
    if (property) {
      handlePropertySelect(property);
    }
  };

  // Handle search
  const handleSearch = (query: string) => {
    // In a real implementation, this would filter properties/POIs
    // For now, we'll just simulate a search
    console.log('Searching for:', query);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  // Handle current location
  const handleCurrentLocation = () => {
    setIsLoading(true);
    // Simulate geolocation API
    setTimeout(() => {
      setMapCenter({ lat: 40.785091, lng: -73.968285 });
      setZoom(15);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="neighborhood-explorer bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Neighborhood Explorer</h1>
          <p className="text-gray-600">Discover the finest properties and amenities in our luxury neighborhoods</p>
        </div>

        {/* Search and Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-grow">
              <SearchBar onSearch={handleSearch} />
            </div>
            <button 
              onClick={handleCurrentLocation}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-medium transition duration-300 flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              My Location
            </button>
          </div>

          <POICategories 
            activeCategory={activeCategory} 
            setActiveCategory={setActiveCategory} 
          />
        </div>

        {/* Map and Info Panel */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Map Section */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <MapComponent
                properties={mockProperties}
                pois={selectedPOIs}
                center={mapCenter}
                zoom={zoom}
                onMarkerClick={handleMarkerClick}
                onMapChange={(center, zoom) => {
                  setMapCenter(center);
                  setZoom(zoom);
                }}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Info Panel */}
          <div className="lg:w-1/3">
            <InfoPanel 
              property={selectedProperty} 
              onPropertySelect={handlePropertySelect}
            />
          </div>
        </div>

        {/* Neighborhood Stats */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Neighborhood Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Walkability Score</h3>
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-4 mr-4">
                  <div className="bg-amber-600 h-4 rounded-full" style={{ width: '92%' }}></div>
                </div>
                <span className="text-lg font-bold text-amber-600">92/100</span>
              </div>
              <p className="text-gray-600 text-sm mt-2">Exceptional walkability with daily conveniences nearby</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Transit Score</h3>
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-4 mr-4">
                  <div className="bg-amber-600 h-4 rounded-full" style={{ width: '88%' }}></div>
                </div>
                <span className="text-lg font-bold text-amber-600">88/100</span>
              </div>
              <p className="text-gray-600 text-sm mt-2">Excellent public transit options within walking distance</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-2">Safety Rating</h3>
              <div className="flex items-center">
                <div className="w-full bg-gray-200 rounded-full h-4 mr-4">
                  <div className="bg-amber-600 h-4 rounded-full" style={{ width: '95%' }}></div>
                </div>
                <span className="text-lg font-bold text-amber-600">95/100</span>
              </div>
              <p className="text-gray-600 text-sm mt-2">One of the safest neighborhoods in the city</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeighborhoodExplorer;