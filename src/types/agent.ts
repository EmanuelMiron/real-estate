export type AgentStatus = 'available' | 'busy' | 'offline';

export type Specialization = 'luxury homes' | 'commercial' | 'investment properties' | 'vacation homes' | 'urban estates' | 'country estates';

export interface AgentProfile {
  id: string;
  name: string;
  title: string;
  yearsOfExperience: number;
  photo: string;
  specializations: Specialization[];
  contact: {
    phone: string;
    email: string;
    socialMedia: {
      linkedin?: string;
      instagram?: string;
      facebook?: string;
    };
  };
  rating: number;
  reviewCount: number;
  languages: string[];
  status: AgentStatus;
  nextAvailable?: string;
  lastUpdated: string;
  propertiesSold: {
    lifetime: number;
    thisYear: number;
  };
  averageSalePrice: number;
  clientSatisfaction: number;
  responseTime: {
    average: number; // in hours
    fastest: number; // in hours
  };
}