import React, { useState, useEffect } from 'react';
import { Property, PointOfInterest } from '../../types/property';

interface MapComponentProps {
  properties: Property[];
  pois: PointOfInterest[];
  center: { lat: number; lng: number };
  zoom: number;
  onMarkerClick: (id: string) => void;
  onMapChange: (center: { lat: number; lng: number }, zoom: number) => void;
  isLoading: boolean;
}

const MapComponent: React.FC<MapComponentProps> = ({
  properties,
  pois,
  center,
  zoom,
  onMarkerClick,
  onMapChange,
  isLoading
}) => {
  const [mapLoaded, setMapLoaded] = useState(false);

  // Simulate map loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setMapLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Handle zoom in
  const handleZoomIn = () => {
    onMapChange(center, Math.min(zoom + 1, 20));
  };

  // Handle zoom out
  const handleZoomOut = () => {
    onMapChange(center, Math.max(zoom - 1, 1));
  };

  // Handle fullscreen toggle
  const handleFullscreen = () => {
    // In a real implementation, this would toggle fullscreen mode
    alert('Fullscreen mode would be activated in a real implementation');
  };

  return (
    <div className="relative h-[500px] w-full rounded-xl overflow-hidden">
      {/* Map Container */}
      <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
        {isLoading ? (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600 mb-4"></div>
            <p className="text-gray-700">Loading map...</p>
          </div>
        ) : !mapLoaded ? (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600 mb-4"></div>
            <p className="text-gray-700">Initializing map...</p>
          </div>
        ) : (
          <div className="w-full h-full relative bg-gradient-to-br from-blue-50 to-amber-50">
            {/* Mock Map Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-amber-100">
              {/* Roads */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-400"></div>
              <div className="absolute top-1/3 left-1/4 w-1 h-2/3 bg-gray-400"></div>
              <div className="absolute top-2/3 left-3/4 w-1 h-1/3 bg-gray-400"></div>
              
              {/* Parks */}
              <div className="absolute top-1/4 left-1/5 w-24 h-16 bg-green-200 rounded-lg"></div>
              <div className="absolute bottom-1/4 right-1/4 w-32 h-20 bg-green-200 rounded-lg"></div>
              
              {/* Water */}
              <div className="absolute bottom-0 left-0 w-1/3 h-16 bg-blue-300"></div>
            </div>
            
            {/* Property Markers */}
            {properties.map(property => (
              <button
                key={property.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                style={{
                  left: `${50 + (property.coordinates.lng - center.lng) * 1000}%`,
                  top: `${50 - (property.coordinates.lat - center.lat) * 1000}%`
                }}
                onClick={() => onMarkerClick(property.id)}
                aria-label={`View property: ${property.title}`}
              >
                <div className="relative">
                  <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center shadow-lg">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                    </svg>
                  </div>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full bg-white px-2 py-1 rounded shadow-lg text-xs font-medium whitespace-nowrap">
                    ${property.price.toLocaleString()}
                  </div>
                </div>
              </button>
            ))}
            
            {/* POI Markers */}
            {pois.map(poi => (
              <button
                key={poi.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                style={{
                  left: `${50 + (poi.coordinates.lng - center.lng) * 1000}%`,
                  top: `${50 - (poi.coordinates.lat - center.lat) * 1000}%`
                }}
                onClick={() => alert(`${poi.name} - Rating: ${poi.rating}`)}
                aria-label={`View point of interest: ${poi.name}`}
              >
                <div className="relative">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center shadow-md ${
                    poi.type === 'school' ? 'bg-blue-500' :
                    poi.type === 'restaurant' ? 'bg-red-500' :
                    poi.type === 'transit' ? 'bg-purple-500' :
                    poi.type === 'shopping' ? 'bg-pink-500' :
                    poi.type === 'park' ? 'bg-green-500' :
                    'bg-indigo-500'
                  }`}>
                    {poi.type === 'school' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10.394 2.08a1 1 0 00-.788 0l-7 2.5a1 1 0 000 1.84L5.25 7.89l6.75-2.5a1 1 0 01.788 0l7 2.5a1 1 0 010 1.84l-7 2.5a1 1 0 01-.788 0l-7-2.5A1 1 0 003 12.5v5a1 1 0 001 1h12a1 1 0 001-1v-5a1 1 0 00-.394-.788l-7-2.5z" />
                      </svg>
                    )}
                    {poi.type === 'restaurant' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM17 4a1 1 0 10-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4z" />
                      </svg>
                    )}
                    {poi.type === 'transit' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                      </svg>
                    )}
                    {poi.type === 'shopping' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v1H5a1 1 0 00-.994.89l-1 9A1 1 0 004 18h12a1 1 0 00.994-1.11l-1-9A1 1 0 0015 7h-1V6a4 4 0 00-4-4zm2 5V6a2 2 0 10-4 0v1h4zm-6 3a1 1 0 112 0 1 1 0 01-2 0zm7-1a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                      </svg>
                    )}
                    {poi.type === 'park' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                      </svg>
                    )}
                    {poi.type === 'healthcare' && (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm3-1a1 1 0 11-2 0 1 1 0 012 0zm3 1a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button 
          onClick={handleZoomIn}
          className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Zoom in"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
        <button 
          onClick={handleZoomOut}
          className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Zoom out"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </button>
        <button 
          onClick={handleFullscreen}
          className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-amber-500"
          aria-label="Toggle fullscreen"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h4a1 1 0 010 2H6.414l2.293 2.293a1 1 0 11-1.414 1.414L5 6.414V8a1 1 0 01-2 0V4zm9 1a1 1 0 010-2h4a1 1 0 011 1v4a1 1 0 01-2 0V6.414l-2.293 2.293a1 1 0 11-1.414-1.414L13.586 5H12zm-9 9a1 1 0 012 0v1.586l2.293-2.293a1 1 0 111.414 1.414L6.414 15H8a1 1 0 010 2H4a1 1 0 01-1-1v-4zm13-1a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 010-2h1.586l-2.293-2.293a1 1 0 111.414-1.414L15 13.586V12a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>

      {/* Cluster Marker Example */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md px-3 py-2">
        <div className="flex items-center">
          <div className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center text-xs font-bold">
            3
          </div>
          <span className="ml-2 text-sm text-gray-600">Clustered properties</span>
        </div>
      </div>
    </div>
  );
};

export default MapComponent;