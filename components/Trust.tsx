'use client';

import { motion } from 'framer-motion';
import { Dumbbell, Target, Zap, TrendingUp, MapPin, Users } from 'lucide-react';

const Trust = () => {
  const features = [
    { icon: Target, text: 'Basketball Training' },
    { icon: Dumbbell, text: 'Sports Performance' },
    { icon: TrendingUp, text: 'Strength Training' },
    { icon: Zap, text: 'Speed & Agility' },
    { icon: MapPin, text: 'Central NJ' },
    { icon: Users, text: 'All Skill Levels' },
  ];

  return (
    <section id="trust" className="section-padding bg-gray-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <p className="section-label">Proud Partner of</p>
          <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl text-gray-900 tracking-wide">
            22 FITNESS
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 md:gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-4 sm:p-5 md:p-6 text-center shadow-sm sm:shadow-md border border-gray-100"
            >
              <feature.icon className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-2 sm:mb-3 text-burgundy" />
              <p className="text-xs sm:text-sm font-semibold text-gray-700 leading-snug">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;
