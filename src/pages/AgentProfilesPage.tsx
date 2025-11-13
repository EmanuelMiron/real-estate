import React from 'react';
import Navigation from '../components/Navigation';
import AgentProfileCards from '../components/AgentProfileCards/AgentProfileCards';
import Footer from '../components/Footer';

const AgentProfilesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header - Editorial style */}
      <section className="relative py-24 overflow-hidden">
        {/* Pink accent block */}
        <div className="absolute top-0 left-0 w-1/3 h-64 bg-editorial-pink opacity-20"></div>

        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative">
          <div className="max-w-3xl ml-auto text-right">
            <div className="inline-block mb-8">
              <span className="editorial-label text-editorial-gray-mid">
                Our Team
              </span>
            </div>

            <h1 className="editorial-heading text-6xl md:text-7xl lg:text-8xl text-editorial-charcoal mb-8">
              Meet the people
              <span className="block text-editorial-pink mt-2">behind the doors</span>
            </h1>

            <p className="editorial-body text-lg md:text-xl text-editorial-gray-mid max-w-2xl ml-auto">
              Local experts with deep market knowledge and genuine passion for
              connecting people with spaces that fit their lives.
            </p>
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <AgentProfileCards />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AgentProfilesPage;