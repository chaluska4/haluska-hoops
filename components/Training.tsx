'use client';

import { motion } from 'framer-motion';
import { Target, Activity, ArrowRight } from 'lucide-react';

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
    <section id="training" className="section-padding bg-gray-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <p className="section-label">Training Services</p>
          <h2 className="section-title mb-3 sm:mb-4">Complete Development</h2>
          <p className="section-subtitle">
            A comprehensive approach to building complete basketball players
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-5 sm:p-6 md:p-8 shadow-sm sm:shadow-md border border-gray-100"
            >
              <div className="bg-burgundy/10 w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6">
                <service.icon className="w-7 h-7 sm:w-8 sm:h-8 text-burgundy" />
              </div>

              <h3 className="font-bebas text-2xl sm:text-3xl text-gray-900 tracking-wide mb-2 sm:mb-3">
                {service.title}
              </h3>

              <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-5 sm:mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-burgundy rounded-full mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#pricing"
                className="inline-flex items-center text-burgundy font-semibold text-sm sm:text-base py-2"
              >
                Learn More
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Training;
