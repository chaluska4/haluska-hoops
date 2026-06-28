'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden pt-20 pb-28 sm:pb-24"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/hero-banner.png')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />
      </div>

      <div className="relative z-10 section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="font-bebas text-[2.75rem] leading-none sm:text-6xl md:text-8xl lg:text-9xl text-white tracking-wider mb-4 sm:mb-6">
            HALUSKA HOOPS
          </h1>

          <div className="space-y-1 sm:space-y-2 mb-6 sm:mb-8">
            {['Basketball.', 'Strength.', 'Speed.'].map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="font-bebas text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-wide"
              >
                {line}
              </motion.p>
            ))}
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="font-bebas text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-burgundy tracking-wide"
            >
              Built Different.
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-base sm:text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 sm:mb-10 leading-relaxed px-1"
          >
            Helping athletes develop elite basketball skills, athleticism, confidence, and game performance through individualized coaching.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-md sm:max-w-none mx-auto"
          >
            <a href="#contact" className="btn-primary w-full sm:w-auto">
              Book Assessment
            </a>
            <a href="#training" className="btn-secondary w-full sm:w-auto">
              View Training
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#trust"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-24 sm:bottom-10 left-1/2 -translate-x-1/2 hidden sm:block"
        aria-label="Scroll to learn more"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-white/70 hover:text-white transition-colors"
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;
