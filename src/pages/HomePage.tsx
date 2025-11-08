import React, { useState, useEffect } from 'react';
import { 
  HeroSection,
  PropertySearch,
  PropertyComparisonTool,
  MortgageCalculator,
  VirtualTourScheduler,
  AgentProfileCards,
  ContactForm,
  Footer
} from "../components";
import { mockProperties } from "../data/mockProperties";

const HomePage: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Handle scroll for back to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Navigation */}
      <div className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center py-4">
            <nav className="flex space-x-8">
              {[
                { id: 'property-search', label: 'Search' },
                { id: 'mortgage-calculator', label: 'Mortgage' },
                { id: 'property-comparison', label: 'Compare' },
                { id: 'virtual-tour', label: 'Tours' },
                { id: 'agents', label: 'Agents' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-600 hover:text-amber-600 font-medium transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
      
      {/* Property Search Section */}
      <section id="property-search" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Find Your Perfect Home</h2>
            <p className="mt-2 text-gray-600">Search our exclusive collection of luxury properties</p>
          </div>
          <PropertySearch />
        </div>
      </section>
      
      {/* Mortgage Calculator Section */}
      <section id="mortgage-calculator" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Mortgage Calculator</h2>
            <p className="mt-2 text-gray-600">Estimate your monthly payments for your dream home</p>
          </div>
          <MortgageCalculator />
        </div>
      </section>
      
      {/* Property Comparison Section */}
      <section id="property-comparison" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Compare Properties</h2>
            <p className="mt-2 text-gray-600">Find the perfect property by comparing key features</p>
          </div>
          <PropertyComparisonTool properties={mockProperties} />
        </div>
      </section>
      
      {/* Virtual Tour Scheduler Section */}
      <section id="virtual-tour" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Virtual Tour Scheduler</h2>
            <p className="mt-2 text-gray-600">Schedule your personalized luxury property tour</p>
          </div>
          <VirtualTourScheduler />
        </div>
      </section>
      
      {/* Agent Profiles Section */}
      <section id="agents" className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Meet Our Experts</h2>
            <p className="mt-2 text-gray-600">Our team of dedicated professionals brings unparalleled expertise</p>
          </div>
          <AgentProfileCards />
        </div>
      </section>
      
      {/* Contact Form Section */}
      <section id="contact" className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Contact Us</h2>
            <p className="mt-2 text-gray-600">Connect with our exclusive property specialists</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>
      
      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-amber-600 text-white p-3 rounded-full shadow-lg hover:bg-amber-700 transition-colors z-50"
          aria-label="Back to top"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;