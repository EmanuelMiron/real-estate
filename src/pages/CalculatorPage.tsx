import React from 'react';
import Navigation from '../components/Navigation';
import MortgageCalculator from '../components/MortgageCalculator';
import Footer from '../components/Footer';

const CalculatorPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header - Right-aligned for asymmetry */}
      <section className="relative py-24 bg-editorial-cream overflow-hidden">
        {/* Pink accent block */}
        <div className="absolute bottom-0 left-0 w-1/3 h-48 bg-editorial-pink opacity-20"></div>

        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative">
          <div className="max-w-3xl ml-auto text-right">
            <div className="inline-block mb-8">
              <span className="editorial-label text-editorial-gray-mid">
                Financial Planning
              </span>
            </div>

            <h1 className="editorial-heading text-6xl md:text-7xl lg:text-8xl text-editorial-charcoal mb-8">
              Calculate your
              <span className="block text-editorial-pink mt-2">investment</span>
            </h1>

            <p className="editorial-body text-lg md:text-xl text-editorial-gray-mid max-w-2xl ml-auto">
              Understand monthly payments, interest rates, and long-term costs.
              Transparency in numbers builds confidence in decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <MortgageCalculator />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CalculatorPage;
