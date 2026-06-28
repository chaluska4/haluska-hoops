'use client';

import { motion } from 'framer-motion';
import { Phone, Instagram as InstagramIcon, Facebook, MapPin, Dumbbell } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">Get In Touch</p>
          <h2 className="font-bebas text-5xl md:text-7xl text-gray-900 tracking-wide mb-4">
            Start Your Journey
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Ready to take your game to the next level? Let&apos;s connect.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <a
              href="tel:732-778-4730"
              className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors group"
            >
              <div className="bg-burgundy/10 p-4 rounded-xl group-hover:bg-burgundy group-hover:scale-110 transition-all">
                <Phone className="w-8 h-8 text-burgundy group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Call or Text</p>
                <p className="font-bebas text-3xl text-gray-900 tracking-wide">732-778-4730</p>
              </div>
            </a>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            <a
              href="https://instagram.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl text-white hover:shadow-xl transition-all hover:scale-105 group"
            >
              <div className="bg-white/20 p-4 rounded-xl group-hover:scale-110 transition-transform">
                <InstagramIcon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-white/90 text-sm mb-1">Reach out via</p>
                <p className="font-bebas text-2xl tracking-wide">Instagram DM</p>
              </div>
            </a>

            <a
              href="https://facebook.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-blue-600 rounded-2xl text-white hover:shadow-xl transition-all hover:scale-105 group"
            >
              <div className="bg-white/20 p-4 rounded-xl group-hover:scale-110 transition-transform">
                <Facebook className="w-8 h-8" />
              </div>
              <div>
                <p className="text-white/90 text-sm mb-1">Reach out via</p>
                <p className="font-bebas text-2xl tracking-wide">Facebook Messages</p>
              </div>
            </a>
          </motion.div>

          {/* Locations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            <div className="p-6 bg-gray-50 rounded-2xl">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-burgundy/10 p-3 rounded-xl">
                  <MapPin className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Basketball Training</p>
                  <p className="font-semibold text-gray-900 text-lg">Gravelly Brook Park</p>
                  <p className="text-gray-600">Matawan, NJ</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gray-50 rounded-2xl">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-burgundy/10 p-3 rounded-xl">
                  <Dumbbell className="w-6 h-6 text-burgundy" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Strength • Speed • Agility</p>
                  <p className="font-semibold text-gray-900 text-lg">Fitness City</p>
                  <p className="text-gray-600">Matawan, NJ</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-burgundy text-white p-8 rounded-2xl text-center"
          >
            <h3 className="font-bebas text-4xl tracking-wide mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Text or call for fastest response. I typically respond within a few hours.
            </p>
            <a
              href="tel:732-778-4730"
              className="inline-block bg-white text-burgundy px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 text-lg"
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
