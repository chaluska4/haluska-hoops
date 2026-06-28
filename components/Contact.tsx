'use client';

import { motion } from 'framer-motion';
import { Phone, Instagram as InstagramIcon, Facebook, MapPin, Dumbbell } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-16"
        >
          <p className="section-label">Get In Touch</p>
          <h2 className="section-title mb-3 sm:mb-4">Start Your Journey</h2>
          <p className="section-subtitle">
            Ready to take your game to the next level? Let&apos;s connect.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6 md:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <a
              href="tel:732-778-4730"
              className="flex items-center gap-4 p-4 sm:p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 touch-card group"
            >
              <div className="bg-burgundy/10 p-3 sm:p-4 rounded-xl group-active:bg-burgundy transition-colors flex-shrink-0">
                <Phone className="w-7 h-7 sm:w-8 sm:h-8 text-burgundy group-active:text-white" />
              </div>
              <div>
                <p className="text-xs sm:text-sm text-gray-600 mb-0.5 sm:mb-1">Call or Text</p>
                <p className="font-bebas text-2xl sm:text-3xl text-gray-900 tracking-wide">732-778-4730</p>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6"
          >
            <a
              href="https://instagram.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 sm:p-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-white touch-card group"
            >
              <div className="bg-white/20 p-3 sm:p-4 rounded-xl flex-shrink-0">
                <InstagramIcon className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div>
                <p className="text-white/90 text-xs sm:text-sm mb-0.5 sm:mb-1">Reach out via</p>
                <p className="font-bebas text-xl sm:text-2xl tracking-wide">Instagram DM</p>
              </div>
            </a>

            <a
              href="https://facebook.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 sm:p-6 bg-blue-600 rounded-2xl text-white touch-card group"
            >
              <div className="bg-white/20 p-3 sm:p-4 rounded-xl flex-shrink-0">
                <Facebook className="w-7 h-7 sm:w-8 sm:h-8" />
              </div>
              <div>
                <p className="text-white/90 text-xs sm:text-sm mb-0.5 sm:mb-1">Reach out via</p>
                <p className="font-bebas text-xl sm:text-2xl tracking-wide">Facebook Messages</p>
              </div>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6"
          >
            <div className="p-4 sm:p-6 bg-gray-50 rounded-2xl">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-burgundy/10 p-2.5 sm:p-3 rounded-xl flex-shrink-0">
                  <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-burgundy" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 mb-0.5 sm:mb-1">Basketball Training</p>
                  <p className="font-semibold text-gray-900 text-base sm:text-lg">Gravelly Brook Park</p>
                  <p className="text-gray-600 text-sm sm:text-base">Matawan, NJ</p>
                </div>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-gray-50 rounded-2xl">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-burgundy/10 p-2.5 sm:p-3 rounded-xl flex-shrink-0">
                  <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-burgundy" />
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-gray-600 mb-0.5 sm:mb-1">Strength • Speed • Agility</p>
                  <p className="font-semibold text-gray-900 text-base sm:text-lg">Fitness City</p>
                  <p className="text-gray-600 text-sm sm:text-base">Matawan, NJ</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-burgundy text-white p-5 sm:p-8 rounded-2xl text-center"
          >
            <h3 className="font-bebas text-3xl sm:text-4xl tracking-wide mb-3 sm:mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-white/90 text-sm sm:text-base mb-5 sm:mb-6 max-w-2xl mx-auto">
              Text or call for fastest response. I typically respond within a few hours.
            </p>
            <a
              href="tel:732-778-4730"
              className="inline-flex items-center justify-center w-full sm:w-auto bg-white text-burgundy px-6 py-3.5 sm:px-8 sm:py-4 rounded-xl font-semibold text-base sm:text-lg active:scale-[0.98] transition-transform"
            >
              Call or Text Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
