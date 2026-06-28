'use client';

import { motion } from 'framer-motion';
import { User, Gauge, Dumbbell, LineChart, Heart, Users } from 'lucide-react';

const WhyHaluska = () => {
  const reasons = [
    {
      icon: User,
      title: 'Individualized Coaching',
      description: 'Every session is tailored to your specific goals, skill level, and development needs.',
    },
    {
      icon: Gauge,
      title: 'Game-Speed Training',
      description: "We train at the intensity and pace you'll face in competition.",
    },
    {
      icon: Dumbbell,
      title: 'Skills + Strength',
      description: 'Develop your basketball skills while building the athleticism to dominate.',
    },
    {
      icon: LineChart,
      title: 'Performance Tracking',
      description: 'Detailed progress monitoring and analytics to measure your improvement.',
    },
    {
      icon: Heart,
      title: 'Confidence Building',
      description: 'Build the mental toughness and self-belief needed to succeed under pressure.',
    },
    {
      icon: Users,
      title: 'All Ages & Levels',
      description: 'From beginners to advanced players, youth to adults - everyone is welcome.',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">What Makes Us Different</p>
          <h2 className="font-bebas text-5xl md:text-7xl text-gray-900 tracking-wide mb-4">
            Why Haluska Hoops
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            A proven system for developing complete basketball players
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center p-8 rounded-2xl hover:bg-gray-50 transition-all"
            >
              <div className="bg-burgundy/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <reason.icon className="w-8 h-8 text-burgundy" />
              </div>
              
              <h3 className="font-bebas text-2xl text-gray-900 tracking-wide mb-3">
                {reason.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHaluska;
