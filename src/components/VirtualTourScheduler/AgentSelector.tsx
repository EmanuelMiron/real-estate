import React from 'react';
import { Agent } from '../../data/agents';

interface AgentSelectorProps {
  selectedAgent: Agent | null;
  onAgentSelect: (agent: Agent) => void;
}

const AgentSelector: React.FC<AgentSelectorProps> = ({ selectedAgent, onAgentSelect }) => {
  // Mock agents data - in a real app, this would come from props or API
  const mockAgents: Agent[] = [
    {
      id: "1",
      name: "Sophia Williams",
      title: "Senior Real Estate Advisor",
      phone: "+1 (310) 555-0123",
      email: "sophia.w@luxuryrealestate.com",
      bio: "With over 15 years of experience in luxury real estate, Sophia specializes in oceanfront properties and has consistently ranked in the top 1% of agents in California.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80",
      propertiesSold: 320,
      yearsExperience: 15
    },
    {
      id: "2",
      name: "James Richardson",
      title: "Manhattan Property Specialist",
      phone: "+1 (212) 555-0456",
      email: "james.r@luxuryrealestate.com",
      bio: "James has an unparalleled knowledge of Manhattan's luxury market and has successfully closed over $2 billion in transactions throughout his career.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80",
      propertiesSold: 285,
      yearsExperience: 12
    },
    {
      id: "3",
      name: "Isabella Martinez",
      title: "Wine Country Estates Expert",
      phone: "+1 (707) 555-0789",
      email: "isabella.m@luxuryrealestate.com",
      bio: "Isabella's expertise in Napa Valley luxury estates is unmatched, with a focus on vineyard properties and luxury estates throughout California's wine country.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1888&q=80",
      propertiesSold: 195,
      yearsExperience: 10
    },
    {
      id: "4",
      name: "Michael Johnson",
      title: "Coastal Luxury Specialist",
      phone: "+1 (305) 555-0345",
      email: "michael.j@luxuryrealestate.com",
      bio: "Michael brings a fresh perspective to South Florida's luxury market, specializing in beachfront properties and modern architectural gems.",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80",
      propertiesSold: 240,
      yearsExperience: 8
    }
  ];

  return (
    <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockAgents.map((agent) => (
          <div
            key={agent.id}
            className={`border rounded-xl p-6 cursor-pointer transition-all duration-300 ${
              selectedAgent?.id === agent.id
                ? 'border-amber-500 bg-amber-50 shadow-md'
                : 'border-gray-200 bg-white hover:shadow-md'
            }`}
            onClick={() => onAgentSelect(agent)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onAgentSelect(agent);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Select agent ${agent.name}, ${agent.title}`}
            aria-pressed={selectedAgent?.id === agent.id}
          >
            <div className="flex flex-col sm:flex-row">
              <div className="flex-shrink-0 mb-4 sm:mb-0 sm:mr-6">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-24 h-24 rounded-full object-cover border-2 border-white shadow"
                />
              </div>
              <div className="flex-grow">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{agent.name}</h3>
                    <p className="text-amber-600 font-medium">{agent.title}</p>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                      Available
                    </span>
                  </div>
                </div>
                
                <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    4.9 (128 reviews)
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {agent.yearsExperience} years experience
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    {agent.propertiesSold} properties sold
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                    </svg>
                    English, Spanish
                  </div>
                </div>
                
                <p className="mt-4 text-gray-600 text-sm line-clamp-2">
                  {agent.bio}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-gray-500 text-sm">
          All our agents are verified professionals with extensive experience in luxury real estate.
        </p>
      </div>
    </div>
  );
};

export default AgentSelector;