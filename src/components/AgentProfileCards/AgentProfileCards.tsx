import React, { useState } from 'react';
import AgentProfileCard from './AgentProfileCard';
import { agents as mockAgents } from '../../data/agents';
import { AgentProfile } from '../../types/agent';

const AgentProfileCards: React.FC = () => {
  const [agents] = useState<AgentProfile[]>(mockAgents);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('rating');

  // Filter and sort agents
  const filteredAndSortedAgents = agents
    .filter(agent => {
      const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           agent.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           agent.specializations.some((spec: string) => spec.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || agent.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      } else if (sortBy === 'experience') {
        return b.yearsOfExperience - a.yearsOfExperience;
      } else if (sortBy === 'properties') {
        return b.propertiesSold.lifetime - a.propertiesSold.lifetime;
      }
      return 0;
    });

  // Simulate loading state
  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Luxury Real Estate Experts</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Our team of dedicated professionals brings unparalleled expertise and personalized service to every luxury property transaction.
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
              Search Agents
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                id="search"
                placeholder="Search by name, title, or specialization..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-gold-500 focus:border-gold-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Availability
            </label>
            <select
              id="status"
              className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-gold-500 focus:border-gold-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="available">Available</option>
              <option value="busy">Busy</option>
              <option value="offline">Offline</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              id="sort"
              className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-gold-500 focus:border-gold-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="rating">Highest Rated</option>
              <option value="experience">Most Experienced</option>
              <option value="properties">Properties Sold</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={handleRefresh}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500"
          >
            <svg className="-ml-1 mr-2 h-5 w-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      {/* Agent Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {[...Array(4)].map((_, index) => (
            <AgentProfileCard key={index} agent={{} as AgentProfile} isLoading={true} />
          ))}
        </div>
      ) : filteredAndSortedAgents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {filteredAndSortedAgents.map((agent) => (
            <AgentProfileCard key={agent.id} agent={agent} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No agents found</h3>
          <p className="mt-1 text-gray-500">Try adjusting your search or filter criteria.</p>
          <div className="mt-6">
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gold-600 hover:bg-gold-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500"
            >
              Clear all filters
            </button>
          </div>
        </div>
      )}

      {/* Stats Section */}
      <div className="mt-16 bg-gradient-to-r from-gold-50 to-amber-50 rounded-2xl shadow-lg p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900">Our Team's Excellence</h2>
            <p className="mt-2 text-gray-600">Exceptional results backed by years of expertise</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-gold-600 mb-2">
                {agents.reduce((sum, agent) => sum + agent.propertiesSold.lifetime, 0)}
              </div>
              <div className="text-gray-600">Properties Sold</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-gold-600 mb-2">
                ${Math.round(agents.reduce((sum, agent) => sum + agent.averageSalePrice, 0) / agents.length / 100000) / 10}B+
              </div>
              <div className="text-gray-600">Transaction Volume</div>
            </div>
            
            <div className="text-center">
              <div className="text-4xl font-bold text-gold-600 mb-2">
                {Math.round(agents.reduce((sum, agent) => sum + agent.yearsOfExperience, 0) / agents.length)}+
              </div>
              <div className="text-gray-600">Avg. Years Experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentProfileCards;