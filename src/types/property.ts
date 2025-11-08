export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number; // in square feet
  description: string;
  features: string[];
  images: string[];
  agent: {
    name: string;
    phone: string;
    email: string;
  };
  propertyType: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface PointOfInterest {
  id: string;
  name: string;
  type: 'school' | 'restaurant' | 'transit' | 'shopping' | 'park' | 'healthcare';
  category: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  rating: number;
}

export interface PropertyFilter {
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  location?: string;
}