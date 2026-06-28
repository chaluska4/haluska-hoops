'use client';

import { motion } from 'framer-motion';
import { Target, Dumbbell, Zap, Activity, Trophy, ArrowRight } from 'lucide-react';

const Training = () => {
  const services = [
    {
      icon: Target,
      title: 'Basketball Skills',
      description: 'Ball handling, shooting mechanics, footwork, finishing, and game IQ development.',
      features: ['Shooting Form', 'Ball Handling', 'Footwork', 'Game Situations'],
    },
    {
      icon: Activity,
      title: 'Sports Performance',
      description: 'Comprehensive athletic development including strength training, speed, agility, explosiveness, and conditioning to build elite athletes.',
      features: ['Strength Training', 'Speed & Agility', 'Power Development', 'Vertical Jump', 'Conditioning', 'Injury Prevention'],
    },
  ];

  return (
    <section id="training" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">Training Services</p>
          <h2 className="font-bebas text-5xl md:text-7xl text-gray-900 tracking-wide mb-4">
            Complete Development
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A comprehensive approach to building complete basketball players
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all border border-gray-100 group"
            >
              <div className="bg-burgundy/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-burgundy group-hover:scale-110 transition-all">
                <service.icon className="w-8 h-8 text-burgundy group-hover:text-white transition-colors" />
              </div>
              
              <h3 className="font-bebas text-3xl text-gray-900 tracking-wide mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-burgundy rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#pricing"
                className="inline-flex items-center text-burgundy font-semibold hover:gap-2 transition-all group"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;
