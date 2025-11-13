import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

const HeroSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Parallax transforms
  const yPink = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const yBlue = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yYellow = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={ref} className="relative bg-white overflow-hidden">
      {/* Main content - strong asymmetric editorial layout */}
      <motion.div
        style={{ opacity }}
        className="max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 py-24 md:py-32 lg:py-40"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

          {/* Text content - left aligned with generous spacing */}
          <motion.div
            className="lg:col-span-6 lg:col-start-1 lg:pt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="space-y-10">
              {/* Small label */}
              <motion.div
                className="inline-block"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="editorial-label text-editorial-gray-mid">
                  Property Collection 2025
                </span>
              </motion.div>

              {/* Large headline - ultra light, maximum impact, tighter line-height */}
              <motion.h1
                className="editorial-heading text-6xl md:text-7xl lg:text-[7rem] xl:text-[8rem] text-editorial-charcoal"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
                Homes
                <span className="block">that feel</span>
                <span className="block text-editorial-yellow">like you</span>
              </motion.h1>

              {/* Body copy - generous line height, offset to right */}
              <motion.div
                className="lg:ml-12 pt-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
              >
                <p className="editorial-body text-lg md:text-xl text-editorial-gray-mid max-w-md">
                  A curated selection of architectural spaces where design meets daily life.
                  <span className="block mt-5">Each property tells its own story.</span>
                </p>
              </motion.div>

              {/* CTA - minimal, flat design with extra spacing */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 pt-4 lg:ml-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.7 }}
              >
                <Link
                  to="/properties"
                  className="px-10 py-4 bg-editorial-yellow text-editorial-charcoal editorial-label transition-all duration-500 hover:bg-editorial-yellow-dark inline-block text-center"
                >
                  View Collection
                </Link>
                <Link
                  to="/virtual-tour"
                  className="px-10 py-4 border border-editorial-charcoal text-editorial-charcoal editorial-label transition-all duration-500 hover:bg-editorial-charcoal hover:text-white inline-block text-center"
                >
                  Schedule Visit
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Image block - offset, color-framed with layering */}
          <motion.div
            className="lg:col-span-6 lg:col-start-7"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="relative lg:-mr-12">
              {/* Pink accent block behind - larger offset for drama with parallax */}
              <motion.div
                style={{ y: yPink }}
                className="absolute -top-12 -right-12 w-full h-full bg-editorial-pink"
              ></motion.div>

              {/* Main image container */}
              <div className="relative bg-white border-2 border-gray-200 overflow-hidden">
                <motion.img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80"
                  alt="Modern architectural home"
                  className="w-full h-[550px] md:h-[650px] object-cover"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                />
              </div>

              {/* Small info card - overlapping with more pronounced offset */}
              <motion.div
                style={{ y: yBlue }}
                className="absolute -bottom-8 -left-8 bg-editorial-blue px-8 py-5 border-2 border-gray-200 shadow-sm"
                whileHover={{ scale: 1.05, y: yBlue.get() - 5 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm text-editorial-charcoal font-light tracking-editorial">
                  <span className="block text-3xl font-light mb-2 tracking-tight">240+</span>
                  <span className="text-xs tracking-[0.12em] uppercase">Curated Properties</span>
                </p>
              </motion.div>

              {/* Secondary small accent - adds depth with parallax */}
              <motion.div
                style={{ y: yYellow }}
                className="hidden lg:block absolute top-8 -left-8 w-24 h-24 bg-editorial-yellow opacity-60"
              ></motion.div>
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* Bottom spacer for breathing room */}
      <div className="h-24"></div>
    </div>
  );
};

export default HeroSection;