import React from 'react';
import { VirtualTourScheduler } from '../components/VirtualTourScheduler';
import Footer from '../components/Footer';

const VirtualTourPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Luxury Property Virtual Tours</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience our premium properties from the comfort of your home with our personalized virtual tour service
          </p>
        </div>
        
        <VirtualTourScheduler />
        
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Need assistance? Contact our luxury property specialists at{' '}
            <a href="tel:+11234567890" className="text-amber-600 hover:underline">
              +1 (123) 456-7890
            </a>
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default VirtualTourPage;