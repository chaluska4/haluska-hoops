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
    <section id="trust" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">Proud Partner of</p>
          <h2 className="font-bebas text-5xl md:text-6xl text-gray-900 tracking-wide">
            22 FITNESS
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-xl transition-all border border-gray-100"
            >
              <feature.icon className="w-10 h-10 mx-auto mb-3 text-burgundy" />
              <p className="text-sm font-semibold text-gray-700">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;
