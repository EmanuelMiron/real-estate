import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import PropertySearch from '../components/PropertySearch';
import FadeInSection from '../components/FadeInSection';
import Footer from '../components/Footer';

const PropertiesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header - Editorial asymmetric layout */}
      <section className="relative py-24 overflow-hidden">
        {/* Blue accent block with parallax */}
        <motion.div
          className="absolute top-0 right-0 w-1/4 h-64 bg-editorial-blue opacity-30"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 0.3 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        ></motion.div>

        <FadeInSection>
          <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 relative">
            <div className="max-w-3xl">
              <div className="inline-block mb-8">
                <span className="editorial-label text-editorial-gray-mid">
                  Browse Collection
                </span>
              </div>

              <h1 className="editorial-heading text-6xl md:text-7xl lg:text-8xl text-editorial-charcoal mb-8">
                Find your
                <span className="block text-editorial-yellow mt-2">next space</span>
              </h1>

              <p className="editorial-body text-lg md:text-xl text-editorial-gray-mid max-w-2xl">
                Each property curated for its architectural merit, location quality,
                and potential to become more than just a house.
              </p>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Search Section */}
      <FadeInSection delay={0.2}>
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
            <PropertySearch />
          </div>
        </section>
      </FadeInSection>

      <Footer />
    </div>
  );
};

export default PropertiesPage;
