import React from 'react';
import AgentProfileCards from '../components/AgentProfileCards/AgentProfileCards';
import Footer from '../components/Footer';

const AgentProfilesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Elite Team of Advisors</h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Connect with our hand-selected experts who specialize in luxury real estate markets worldwide.
            </p>
          </div>
        </div>
      </div>
      
      <AgentProfileCards />
      
      <Footer />
    </div>
  );
};

export default AgentProfilesPage;