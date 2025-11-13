import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import ContactForm from '../components/ContactForm/ContactForm';
import FadeInSection from '../components/FadeInSection';
import Footer from '../components/Footer';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Page Header - Centered with yellow accent */}
      <section className="relative py-24 overflow-hidden">
        {/* Yellow accent blocks with animation */}
        <motion.div
          className="absolute top-12 left-0 w-32 h-32 bg-editorial-yellow"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        ></motion.div>
        <motion.div
          className="absolute bottom-12 right-0 w-24 h-24 bg-editorial-blue"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        ></motion.div>

        <FadeInSection>
          <div className="max-w-4xl mx-auto px-8 sm:px-12 lg:px-16 relative">
            <div className="text-center">
              <div className="inline-block mb-8">
                <span className="editorial-label text-editorial-gray-mid">
                  Get in Touch
                </span>
              </div>

              <h1 className="editorial-heading text-6xl md:text-7xl lg:text-8xl text-editorial-charcoal mb-8">
                Start a
                <span className="block text-editorial-yellow mt-2">conversation</span>
              </h1>

              <p className="editorial-body text-lg md:text-xl text-editorial-gray-mid max-w-2xl mx-auto">
                Share your vision, ask questions, or simply say hello.
                We're here to listen and help you find your perfect space.
              </p>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Form Section */}
      <FadeInSection delay={0.2}>
        <section className="pb-24">
          <div className="max-w-3xl mx-auto px-8 sm:px-12 lg:px-16">
            <ContactForm />
          </div>
        </section>
      </FadeInSection>

      {/* Contact Info Cards - Editorial style */}
      <section className="py-24 bg-editorial-cream">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone */}
            <FadeInSection delay={0.1}>
              <motion.div
                className="editorial-card p-8"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-12 h-12 bg-editorial-yellow mb-6 flex items-center justify-center">
                <svg className="w-6 h-6 text-editorial-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="editorial-subheading text-lg text-editorial-charcoal mb-2">Phone</h3>
              <p className="editorial-body text-sm text-editorial-gray-mid">+1 (555) 123-4567</p>
              </motion.div>
            </FadeInSection>

            {/* Email */}
            <FadeInSection delay={0.2}>
              <motion.div
                className="editorial-card p-8"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-12 h-12 bg-editorial-pink mb-6 flex items-center justify-center">
                  <svg className="w-6 h-6 text-editorial-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="editorial-subheading text-lg text-editorial-charcoal mb-2">Email</h3>
                <p className="editorial-body text-sm text-editorial-gray-mid">hello@estate.co</p>
              </motion.div>
            </FadeInSection>

            {/* Office */}
            <FadeInSection delay={0.3}>
              <motion.div
                className="editorial-card p-8"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-12 h-12 bg-editorial-blue mb-6 flex items-center justify-center">
                  <svg className="w-6 h-6 text-editorial-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="editorial-subheading text-lg text-editorial-charcoal mb-2">Office</h3>
                <p className="editorial-body text-sm text-editorial-gray-mid">123 Design Street<br />San Francisco, CA</p>
              </motion.div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;
