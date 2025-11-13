import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import PropertyCard from '../components/PropertyCard';
import FadeInSection from '../components/FadeInSection';
import Footer from '../components/Footer';
import { mockProperties } from '../data/mockProperties';

const HomePage: React.FC = () => {
  // Get featured properties (first 3)
  const featuredProperties = mockProperties.slice(0, 3).map((p: any) => ({
    ...p,
    propertyType: p.type || 'House'
  }));

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />

      {/* Featured Properties Section - Editorial asymmetric */}
      <section className="py-24 bg-editorial-cream">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          {/* Section header - left aligned */}
          <FadeInSection>
            <div className="mb-16 max-w-2xl">
              <div className="inline-block mb-6">
                <span className="editorial-label text-editorial-gray-mid">
                  Featured
                </span>
              </div>
              <h2 className="editorial-heading-relaxed text-5xl md:text-6xl lg:text-7xl text-editorial-charcoal mb-6">
                Latest additions
              </h2>
              <p className="editorial-body text-base md:text-lg text-editorial-gray-mid max-w-xl">
                Handpicked properties that recently joined our collection.
                Each selected for its distinctive character.
              </p>
            </div>
          </FadeInSection>

          {/* Property Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property, index) => (
              <FadeInSection key={property.id} delay={index * 0.1}>
                <PropertyCard property={property} />
              </FadeInSection>
            ))}
          </div>

          {/* View All Link */}
          <div className="flex justify-center">
            <Link
              to="/properties"
              className="px-10 py-4 border-2 border-editorial-charcoal text-editorial-charcoal font-light tracking-editorial-wide uppercase transition-all duration-300 hover:bg-editorial-charcoal hover:text-white"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview - Modular cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Calculate */}
            <FadeInSection delay={0.1}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <Link to="/calculator" className="group editorial-card p-10 transition-all duration-300 hover:editorial-shadow block">
                  <motion.div
                    className="w-16 h-16 bg-editorial-pink mb-8 flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                <svg className="w-8 h-8 text-editorial-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  </motion.div>
                  <h3 className="editorial-subheading text-2xl text-editorial-charcoal mb-3">
                    Calculate
                  </h3>
                  <p className="editorial-body text-sm text-editorial-gray-mid">
                    Understand your investment with our mortgage calculator
                  </p>
                </Link>
              </motion.div>
            </FadeInSection>

            {/* Tour */}
            <FadeInSection delay={0.2}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <Link to="/virtual-tour" className="group editorial-card p-10 transition-all duration-300 hover:editorial-shadow block">
                  <motion.div
                    className="w-16 h-16 bg-editorial-yellow mb-8 flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    transition={{ duration: 0.3 }}
                  >
                <svg className="w-8 h-8 text-editorial-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  </motion.div>
                  <h3 className="editorial-subheading text-2xl text-editorial-charcoal mb-3">
                    Schedule Tour
                  </h3>
                  <p className="editorial-body text-sm text-editorial-gray-mid">
                    Visit properties that interest you at your convenience
                  </p>
                </Link>
              </motion.div>
            </FadeInSection>

            {/* Agents */}
            <FadeInSection delay={0.3}>
              <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <Link to="/agents" className="group editorial-card p-10 transition-all duration-300 hover:editorial-shadow block">
                  <motion.div
                    className="w-16 h-16 bg-editorial-blue mb-8 flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                <svg className="w-8 h-8 text-editorial-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  </motion.div>
                  <h3 className="editorial-subheading text-2xl text-editorial-charcoal mb-3">
                    Meet Team
                  </h3>
                  <p className="editorial-body text-sm text-editorial-gray-mid">
                    Connect with experts who know the market intimately
                  </p>
                </Link>
              </motion.div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* CTA Section - Editorial with accent */}
      <section className="relative py-32 overflow-hidden">
        {/* Yellow accent */}
        <motion.div
          className="absolute bottom-0 right-0 w-2/5 h-3/4 bg-editorial-yellow opacity-40"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 0.4 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true }}
        ></motion.div>

        <FadeInSection>
          <div className="max-w-4xl mx-auto px-8 sm:px-12 lg:px-16 text-center relative">
            <h2 className="editorial-heading-relaxed text-5xl md:text-6xl lg:text-7xl text-editorial-charcoal mb-8">
              Ready to find
              <span className="block text-editorial-charcoal mt-1">your space?</span>
            </h2>
            <p className="editorial-body text-lg text-editorial-gray-mid mb-12 max-w-2xl mx-auto">
              Start your journey today. Browse properties, schedule tours,
              or speak with our team.
            </p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Link
                to="/properties"
                className="px-10 py-4 bg-editorial-yellow text-editorial-charcoal font-light tracking-editorial-wide uppercase transition-all duration-300 hover:bg-editorial-yellow-dark"
              >
                Browse Properties
              </Link>
              <Link
                to="/contact"
                className="px-10 py-4 border-2 border-editorial-charcoal text-editorial-charcoal font-light tracking-editorial-wide uppercase transition-all duration-300 hover:bg-editorial-charcoal hover:text-white"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </FadeInSection>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;