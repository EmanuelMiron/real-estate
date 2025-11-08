import { Property } from '../types/property';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Luxury Oceanfront Villa',
    price: 4500000,
    location: 'Malibu, CA',
    bedrooms: 5,
    bathrooms: 4.5,
    area: 6500,
    description: 'Stunning oceanfront villa with panoramic views and luxury amenities.',
    features: ['Pool', 'Garage', 'Garden', 'Ocean View'],
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1771&q=80'],
    agent: {
      name: 'John Smith',
      phone: '+1 (555) 123-4567',
      email: 'john.smith@luxuryrealestate.com',
    },
    propertyType: 'Villa',
    coordinates: {
      lat: 34.0259,
      lng: -118.7798
    }
  },
  {
    id: '2',
    title: 'Modern Downtown Penthouse',
    price: 3250000,
    location: 'New York, NY',
    bedrooms: 3,
    bathrooms: 3.5,
    area: 3200,
    description: 'Sleek penthouse in the heart of Manhattan with city skyline views.',
    features: ['Pool', 'Garden', 'Gym', 'Concierge'],
    images: ['https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'Sarah Johnson',
      phone: '+1 (555) 234-5678',
      email: 'sarah.j@luxuryrealestate.com',
    },
    propertyType: 'Condo',
    coordinates: {
      lat: 40.7128,
      lng: -74.0060
    }
  },
  {
    id: '3',
    title: 'Hillside Estate with Vineyard',
    price: 8950000,
    location: 'Napa Valley, CA',
    bedrooms: 6,
    bathrooms: 7,
    area: 12000,
    description: 'Expansive estate with private vineyard and breathtaking valley views.',
    features: ['Pool', 'Garage', 'Garden', 'Wine Cellar'],
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'Michael Brown',
      phone: '+1 (555) 345-6789',
      email: 'michael.b@luxuryrealestate.com',
    },
    propertyType: 'House',
    coordinates: {
      lat: 38.5023,
      lng: -122.4562
    }
  },
  {
    id: '4',
    title: 'Historic Townhouse Renovation',
    price: 2750000,
    location: 'Boston, MA',
    bedrooms: 4,
    bathrooms: 3.5,
    area: 4200,
    description: 'Beautifully restored historic townhouse with modern amenities.',
    features: ['Garage', 'Garden', 'Fireplace', 'Historic'],
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'Emily Davis',
      phone: '+1 (555) 456-7890',
      email: 'emily.d@luxuryrealestate.com',
    },
    propertyType: 'Townhouse',
    coordinates: {
      lat: 42.3584,
      lng: -71.0598
    }
  },
  {
    id: '5',
    title: 'Private Island Resort',
    price: 15000000,
    location: 'Miami, FL',
    bedrooms: 8,
    bathrooms: 10,
    area: 18000,
    description: 'Exclusive private island with resort-style amenities and beach access.',
    features: ['Pool', 'Garage', 'Garden', 'Beach Access', 'Spa'],
    images: ['https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'Robert Wilson',
      phone: '+1 (555) 567-8901',
      email: 'robert.w@luxuryrealestate.com',
    },
    propertyType: 'Villa',
    coordinates: {
      lat: 25.7617,
      lng: -80.1918
    }
  },
  {
    id: '6',
    title: 'Mountain View Luxury Cabin',
    price: 1850000,
    location: 'Aspen, CO',
    bedrooms: 4,
    bathrooms: 3,
    area: 3800,
    description: 'Luxury mountain cabin with stunning views and modern amenities.',
    features: ['Pool', 'Garage', 'Garden', 'Mountain View'],
    images: ['https://images.unsplash.com/photo-1591474200742-8e512e6f98f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'Jennifer Lee',
      phone: '+1 (555) 678-9012',
      email: 'jennifer.l@luxuryrealestate.com',
    },
    propertyType: 'House',
    coordinates: {
      lat: 39.1911,
      lng: -106.8175
    }
  },
  {
    id: '7',
    title: 'Urban Luxury Loft',
    price: 1950000,
    location: 'Chicago, IL',
    bedrooms: 2,
    bathrooms: 2.5,
    area: 2800,
    description: 'Contemporary loft in the city center with industrial design elements.',
    features: ['Gym', 'Concierge', 'Rooftop'],
    images: ['https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'David Miller',
      phone: '+1 (555) 789-0123',
      email: 'david.m@luxuryrealestate.com',
    },
    propertyType: 'Condo',
    coordinates: {
      lat: 41.8781,
      lng: -87.6298
    }
  },
  {
    id: '8',
    title: 'Seaside Mediterranean Villa',
    price: 6750000,
    location: 'Santa Barbara, CA',
    bedrooms: 6,
    bathrooms: 6.5,
    area: 8500,
    description: 'Mediterranean-style villa with private beach access and luxury amenities.',
    features: ['Pool', 'Garage', 'Garden', 'Ocean View', 'Wine Cellar'],
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1775&q=80'],
    agent: {
      name: 'Lisa Anderson',
      phone: '+1 (555) 890-1234',
      email: 'lisa.a@luxuryrealestate.com',
    },
    propertyType: 'Villa',
    coordinates: {
      lat: 34.4208,
      lng: -119.6982
    }
  },
  {
    id: '9',
    title: 'Exclusive Waterfront Condo',
    price: 3850000,
    location: 'Miami Beach, FL',
    bedrooms: 3,
    bathrooms: 3.5,
    area: 3600,
    description: 'Luxury waterfront condo with direct beach access and resort amenities.',
    features: ['Pool', 'Gym', 'Beach Access', 'Concierge'],
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'James Taylor',
      phone: '+1 (555) 901-2345',
      email: 'james.t@luxuryrealestate.com',
    },
    propertyType: 'Condo',
    coordinates: {
      lat: 25.7907,
      lng: -80.1300
    }
  },
  {
    id: '10',
    title: 'Gated Community Mansion',
    price: 5200000,
    location: 'Beverly Hills, CA',
    bedrooms: 7,
    bathrooms: 8,
    area: 11000,
    description: 'Luxury mansion in exclusive gated community with panoramic city views.',
    features: ['Pool', 'Garage', 'Garden', 'Gym', 'Theater'],
    images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'Patricia Moore',
      phone: '+1 (555) 012-3456',
      email: 'patricia.m@luxuryrealestate.com',
    },
    propertyType: 'House',
    coordinates: {
      lat: 34.0736,
      lng: -118.4004
    }
  },
  {
    id: '11',
    title: 'Luxury Lakefront Estate',
    price: 4100000,
    location: 'Lake Tahoe, CA',
    bedrooms: 5,
    bathrooms: 5.5,
    area: 7200,
    description: 'Stunning lakefront estate with private dock and mountain views.',
    features: ['Pool', 'Garage', 'Garden', 'Lake View'],
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1753&q=80'],
    agent: {
      name: 'Thomas Jackson',
      phone: '+1 (555) 123-4567',
      email: 'thomas.j@luxuryrealestate.com',
    },
    propertyType: 'House',
    coordinates: {
      lat: 39.1611,
      lng: -120.0330
    }
  },
  {
    id: '12',
    title: 'Designer Townhouse with Rooftop',
    price: 2950000,
    location: 'San Francisco, CA',
    bedrooms: 4,
    bathrooms: 4,
    area: 4500,
    description: 'Designer townhouse with rooftop terrace and city skyline views.',
    features: ['Garage', 'Garden', 'Rooftop', 'City View'],
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'],
    agent: {
      name: 'Amanda White',
      phone: '+1 (555) 234-5678',
      email: 'amanda.w@luxuryrealestate.com',
    },
    propertyType: 'Townhouse',
    coordinates: {
      lat: 37.7749,
      lng: -122.4194
    }
  },
];