import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80')" 
        }}
      ></div>
      
      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Discover Your Dream <span className="text-amber-500">Luxury Home</span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-2xl">
            Explore our exclusive collection of premium properties in the world's most desirable locations. 
            Your perfect sanctuary awaits.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <button className="px-8 py-3 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors shadow-lg">
              Explore Properties
            </button>
            <button className="px-8 py-3 bg-white bg-opacity-10 text-white font-medium rounded-lg hover:bg-opacity-20 transition-colors border border-white border-opacity-20">
              Schedule a Tour
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-900 to-transparent"></div>
    </div>
  );
};

export default HeroSection;