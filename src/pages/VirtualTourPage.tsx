import React from 'react';
import Navigation from '../components/Navigation';
import { VirtualTourScheduler } from '../components/VirtualTourScheduler';
import Footer from '../components/Footer';

const VirtualTourPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header - Editorial with blue accent */}
      <section className="relative py-24 overflow-hidden">
        {/* Blue accent block */}
        <div className="absolute bottom-0 right-0 w-2/5 h-56 bg-editorial-blue opacity-30"></div>

        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative">
          <div className="max-w-3xl">
            <div className="inline-block mb-8">
              <span className="editorial-label text-editorial-gray-mid">
                Visit Properties
              </span>
            </div>

            <h1 className="editorial-heading text-6xl md:text-7xl lg:text-8xl text-editorial-charcoal mb-8">
              Schedule
              <span className="block text-editorial-blue mt-2">your tour</span>
            </h1>

            <p className="editorial-body text-lg md:text-xl text-editorial-gray-mid max-w-2xl">
              Book a personalized visit at your convenience. See properties in
              person and experience the spaces firsthand.
            </p>
          </div>
        </div>
      </section>

      {/* Tour Scheduler */}
      <section className="py-24 bg-editorial-cream">
        <div className="max-w-4xl mx-auto px-8 sm:px-12 lg:px-16">
          <VirtualTourScheduler />
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-8 sm:px-12 lg:px-16 text-center">
          <p className="editorial-body text-editorial-gray-mid">
            Need assistance? Contact us at{' '}
            <a
              href="tel:+15551234567"
              className="text-editorial-charcoal hover:text-editorial-blue transition-colors duration-300 border-b border-editorial-charcoal"
            >
              +1 (555) 123-4567
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VirtualTourPage;