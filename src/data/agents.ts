import { AgentProfile } from '../types/agent';

// For backward compatibility with existing components
export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  bio: string;
  image: string;
  propertiesSold: number;
  yearsExperience: number;
}

export const agents: AgentProfile[] = [
  {
    id: '1',
    name: 'Alexandra Sterling',
    title: 'Senior Luxury Property Specialist',
    yearsOfExperience: 12,
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    specializations: ['luxury homes', 'urban estates'],
    contact: {
      phone: '+1 (555) 123-4567',
      email: 'alexandra.sterling@luxuryrealestate.com',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/alexandrasterling',
        instagram: 'https://instagram.com/alexandrasterling_luxury',
        facebook: 'https://facebook.com/alexandrasterlingluxury'
      }
    },
    rating: 4.9,
    reviewCount: 127,
    languages: ['English', 'French', 'Spanish'],
    status: 'available',
    lastUpdated: '2023-06-15T14:30:00Z',
    propertiesSold: {
      lifetime: 342,
      thisYear: 28
    },
    averageSalePrice: 2750000,
    clientSatisfaction: 98,
    responseTime: {
      average: 1.2,
      fastest: 0.5
    }
  },
  {
    id: '2',
    name: 'Marcus Wellington',
    title: 'Commercial Investment Advisor',
    yearsOfExperience: 18,
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    specializations: ['commercial', 'investment properties'],
    contact: {
      phone: '+1 (555) 987-6543',
      email: 'marcus.wellington@luxuryrealestate.com',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/marcuswellington',
        instagram: 'https://instagram.com/marcuswellington_commercial'
      }
    },
    rating: 4.8,
    reviewCount: 94,
    languages: ['English', 'German', 'Italian'],
    status: 'busy',
    nextAvailable: 'Today at 3:00 PM',
    lastUpdated: '2023-06-15T13:45:00Z',
    propertiesSold: {
      lifetime: 218,
      thisYear: 19
    },
    averageSalePrice: 5400000,
    clientSatisfaction: 96,
    responseTime: {
      average: 2.1,
      fastest: 1.0
    }
  },
  {
    id: '3',
    name: 'Isabella Montague',
    title: 'Luxury Vacation Property Expert',
    yearsOfExperience: 9,
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    specializations: ['vacation homes', 'country estates'],
    contact: {
      phone: '+1 (555) 456-7890',
      email: 'isabella.montague@luxuryrealestate.com',
      socialMedia: {
        instagram: 'https://instagram.com/isabellamontague_vacation',
        facebook: 'https://facebook.com/isabellamontagueluxury'
      }
    },
    rating: 5.0,
    reviewCount: 86,
    languages: ['English', 'French', 'Portuguese'],
    status: 'offline',
    nextAvailable: 'Tomorrow at 10:00 AM',
    lastUpdated: '2023-06-15T12:15:00Z',
    propertiesSold: {
      lifetime: 176,
      thisYear: 15
    },
    averageSalePrice: 3200000,
    clientSatisfaction: 99,
    responseTime: {
      average: 0.8,
      fastest: 0.3
    }
  },
  {
    id: '4',
    name: 'James Blackwood',
    title: 'Executive Property Consultant',
    yearsOfExperience: 15,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80',
    specializations: ['luxury homes', 'urban estates', 'investment properties'],
    contact: {
      phone: '+1 (555) 234-5678',
      email: 'james.blackwood@luxuryrealestate.com',
      socialMedia: {
        linkedin: 'https://linkedin.com/in/jamesblackwood',
        instagram: 'https://instagram.com/jamesblackwood_executive',
        facebook: 'https://facebook.com/jamesblackwoodluxury'
      }
    },
    rating: 4.7,
    reviewCount: 142,
    languages: ['English', 'Mandarin', 'Japanese'],
    status: 'available',
    lastUpdated: '2023-06-15T15:00:00Z',
    propertiesSold: {
      lifetime: 298,
      thisYear: 24
    },
    averageSalePrice: 4100000,
    clientSatisfaction: 97,
    responseTime: {
      average: 1.5,
      fastest: 0.7
    }
  }
];

// For backward compatibility with existing components
export const mockAgents: Agent[] = agents.map(agent => ({
  id: agent.id,
  name: agent.name,
  title: agent.title,
  phone: agent.contact.phone,
  email: agent.contact.email,
  bio: `Expert in ${agent.specializations.join(', ')} with ${agent.yearsOfExperience} years of experience.`,
  image: agent.photo,
  propertiesSold: agent.propertiesSold.lifetime,
  yearsExperience: agent.yearsOfExperience
}));