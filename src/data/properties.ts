import { Property } from "../types/property";

export const properties: Property[] = [
  {
    id: "1",
    title: "Oceanfront Luxury Villa",
    price: 5450000,
    location: "Malibu, California",
    bedrooms: 6,
    bathrooms: 7,
    area: 8500,
    description: "Stunning oceanfront villa with panoramic views and direct beach access. This architectural masterpiece features floor-to-ceiling windows, a infinity pool, and smart home technology throughout.",
    features: ["Ocean View", "Infinity Pool", "Home Theater", "Wine Cellar", "Smart Home", "Gym"],
    images: [
      "/images/property1-1.jpg",
      "/images/property1-2.jpg",
      "/images/property1-3.jpg"
    ],
    agent: {
      name: "Sophia Williams",
      phone: "+1 (310) 555-0123",
      email: "sophia.w@luxuryrealestate.com"
    },
    propertyType: "Villa",
    coordinates: {
      lat: 34.0259,
      lng: -118.7798
    }
  },
  {
    id: "2",
    title: "Downtown Penthouse Suite",
    price: 3250000,
    location: "Manhattan, New York",
    bedrooms: 4,
    bathrooms: 4,
    area: 4200,
    description: "Luxurious penthouse in the heart of Manhattan with 360-degree city views. Features include a private rooftop terrace, gourmet kitchen, and premium finishes throughout.",
    features: ["City View", "Rooftop Terrace", "Gourmet Kitchen", "Concierge", "Parking", "Doorman"],
    images: [
      "/images/property2-1.jpg",
      "/images/property2-2.jpg",
      "/images/property2-3.jpg"
    ],
    agent: {
      name: "James Richardson",
      phone: "+1 (212) 555-0456",
      email: "james.r@luxuryrealestate.com"
    },
    propertyType: "Condo",
    coordinates: {
      lat: 40.7831,
      lng: -73.9712
    }
  },
  {
    id: "3",
    title: "Hillside Estate with Vineyard",
    price: 7800000,
    location: "Napa Valley, California",
    bedrooms: 8,
    bathrooms: 9,
    area: 12500,
    description: "Expansive estate nestled in the prestigious Napa Valley with private vineyard, wine cellar, and breathtaking valley views. Perfect for entertaining and wine enthusiasts.",
    features: ["Vineyard", "Wine Cellar", "Guest House", "Pool", "Tennis Court", "Garden"],
    images: [
      "/images/property3-1.jpg",
      "/images/property3-2.jpg",
      "/images/property3-3.jpg"
    ],
    agent: {
      name: "Isabella Martinez",
      phone: "+1 (707) 555-0789",
      email: "isabella.m@luxuryrealestate.com"
    },
    propertyType: "House",
    coordinates: {
      lat: 38.5023,
      lng: -122.4562
    }
  },
  {
    id: "4",
    title: "Modern Beachfront Condo",
    price: 2150000,
    location: "Miami Beach, Florida",
    bedrooms: 3,
    bathrooms: 3,
    area: 2800,
    description: "Sleek and modern beachfront condo with direct ocean access and designer finishes. Features include smart home technology, panoramic balcony, and access to luxury amenities.",
    features: ["Beachfront", "Smart Home", "Balcony", "Gym", "Pool", "Spa"],
    images: [
      "/images/property4-1.jpg",
      "/images/property4-2.jpg",
      "/images/property4-3.jpg"
    ],
    agent: {
      name: "Michael Johnson",
      phone: "+1 (305) 555-0345",
      email: "michael.j@luxuryrealestate.com"
    },
    propertyType: "Condo",
    coordinates: {
      lat: 25.7907,
      lng: -80.1300
    }
  },
  {
    id: "5",
    title: "Historic Mansion",
    price: 4650000,
    location: "Boston, Massachusetts",
    bedrooms: 7,
    bathrooms: 6,
    area: 9200,
    description: "Majestic historic mansion in prestigious Beacon Hill with original architectural details and modern upgrades. Features include grand ballroom, library, and landscaped gardens.",
    features: ["Historic", "Ballroom", "Library", "Garden", "Fireplaces", "Garage"],
    images: [
      "/images/property5-1.jpg",
      "/images/property5-2.jpg",
      "/images/property5-3.jpg"
    ],
    agent: {
      name: "Elizabeth Thompson",
      phone: "+1 (617) 555-0678",
      email: "elizabeth.t@luxuryrealestate.com"
    },
    propertyType: "House",
    coordinates: {
      lat: 42.3584,
      lng: -71.0598
    }
  },
  {
    id: "6",
    title: "Mountain View Retreat",
    price: 3850000,
    location: "Aspen, Colorado",
    bedrooms: 5,
    bathrooms: 5,
    area: 6800,
    description: "Luxurious mountain retreat with stunning views of the Rockies. Features include ski-in/ski-out access, hot tub, fireplace, and spacious deck for outdoor entertaining.",
    features: ["Mountain View", "Ski Access", "Hot Tub", "Fireplace", "Deck", "Garage"],
    images: [
      "/images/property6-1.jpg",
      "/images/property6-2.jpg",
      "/images/property6-3.jpg"
    ],
    agent: {
      name: "Robert Chen",
      phone: "+1 (970) 555-0234",
      email: "robert.c@luxuryrealestate.com"
    },
    propertyType: "House",
    coordinates: {
      lat: 39.1911,
      lng: -106.8175
    }
  },
  {
    id: "7",
    title: "Lakeside Luxury Home",
    price: 2950000,
    location: "Lake Tahoe, California",
    bedrooms: 4,
    bathrooms: 4,
    area: 5200,
    description: "Beautiful lakeside home with private dock and panoramic water views. Features include open floor plan, gourmet kitchen, and large windows to capture the scenery.",
    features: ["Lake View", "Private Dock", "Open Floor Plan", "Gourmet Kitchen", "Deck", "Fireplace"],
    images: [
      "/images/property7-1.jpg",
      "/images/property7-2.jpg",
      "/images/property7-3.jpg"
    ],
    agent: {
      name: "Jennifer Park",
      phone: "+1 (530) 555-0567",
      email: "jennifer.p@luxuryrealestate.com"
    },
    propertyType: "House",
    coordinates: {
      lat: 39.1611,
      lng: -120.0330
    }
  },
  {
    id: "8",
    title: "Urban Loft with Rooftop",
    price: 1850000,
    location: "Chicago, Illinois",
    bedrooms: 2,
    bathrooms: 2,
    area: 3200,
    description: "Spacious urban loft in trendy neighborhood with private rooftop terrace. Features include exposed brick, high ceilings, and modern industrial design elements.",
    features: ["Rooftop Terrace", "Exposed Brick", "High Ceilings", "Industrial Design", "Open Layout", "Parking"],
    images: [
      "/images/property8-1.jpg",
      "/images/property8-2.jpg",
      "/images/property8-3.jpg"
    ],
    agent: {
      name: "David Wilson",
      phone: "+1 (312) 555-0890",
      email: "david.w@luxuryrealestate.com"
    },
    propertyType: "Condo",
    coordinates: {
      lat: 41.8781,
      lng: -87.6298
    }
  }
];