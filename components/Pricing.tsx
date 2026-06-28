'use client';

import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const singleSessions = [
    { name: 'Assessment Session', time60: '$55', time90: '$75', badge: 'First Timer', description: 'First time only' },
    { name: 'Drop-In', time60: '$80', time90: '$110', badge: null, description: 'Single session' },
  ];

  const packages = [
    { name: 'Starter', sessions: '5 Sessions', time60: '$300', time90: '$425', savings: 'Save $100 vs drop-in', popular: false },
    { name: 'Commitment', sessions: '10 Sessions', time60: '$550', time90: '$800', savings: 'Save $250 vs drop-in', popular: true },
  ];

  const monthlyPlans = [
    { name: 'Standard', sessions: '4 sessions/month (once per week)', time60: '$225/mo', time90: '$325/mo', popular: false },
    { name: 'Serious', sessions: '8 sessions/month (twice per week)', time60: '$420/mo', time90: '$620/mo', popular: false },
  ];

  const groupTraining = [
    { name: 'Drop-In', price: '$40', subtitle: '/athlete' },
    { name: 'Starter Package', sessions: '5 sessions', price: '$35', subtitle: '/athlete', total: '$175 total' },
    { name: 'Commitment Package', sessions: '10 sessions', price: '$30', subtitle: '/athlete', total: '$300 total' },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">Investment</p>
          <h2 className="font-bebas text-5xl md:text-7xl text-gray-900 tracking-wide mb-4">
            Training Packages
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Flexible options designed for every athlete&apos;s commitment level
          </p>
        </motion.div>

        {/* Single Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="font-bebas text-3xl text-gray-900 tracking-wide mb-6 text-center">Single Sessions</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {singleSessions.map((session, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-xl text-gray-900">{session.name}</h4>
                    <p className="text-sm text-gray-600">{session.description}</p>
                  </div>
                  {session.badge && (
                    <span className="bg-burgundy text-white px-3 py-1 rounded text-xs font-semibold">
                      {session.badge}
                    </span>
                  )}
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 text-center py-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">60 min</p>
                    <p className="text-2xl font-bold text-burgundy">{session.time60}</p>
                  </div>
                  <div className="flex-1 text-center py-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">90 min</p>
                    <p className="text-2xl font-bold text-burgundy">{session.time90}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Packages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h3 className="font-bebas text-3xl text-gray-900 tracking-wide mb-6 text-center">Packages</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {packages.map((pkg, index) => (
              <div key={index} className={`bg-white rounded-xl p-6 shadow-md relative ${
                pkg.popular ? 'border-2 border-burgundy' : 'border border-gray-100'
              }`}>
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-burgundy text-white px-4 py-1 rounded-full text-xs font-semibold">
                    BEST VALUE
                  </div>
                )}
                <div className="mb-4">
                  <h4 className="font-bold text-xl text-gray-900 flex items-center gap-2">
                    {pkg.name}
                  </h4>
                  <p className="text-sm text-gray-600">{pkg.sessions}</p>
                  <p className="text-xs text-burgundy font-semibold mt-1">{pkg.savings}</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 text-center py-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">60 min</p>
                    <p className="text-2xl font-bold text-burgundy">{pkg.time60}</p>
                  </div>
                  <div className="flex-1 text-center py-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">90 min</p>
                    <p className="text-2xl font-bold text-burgundy">{pkg.time90}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Monthly Plans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="font-bebas text-3xl text-gray-900 tracking-wide mb-6 text-center">Monthly Plans</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {monthlyPlans.map((plan, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <div className="mb-4">
                  <h4 className="font-bold text-xl text-gray-900">{plan.name}</h4>
                  <p className="text-sm text-gray-600">{plan.sessions}</p>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 text-center py-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">60 min</p>
                    <p className="text-2xl font-bold text-burgundy">{plan.time60}</p>
                  </div>
                  <div className="flex-1 text-center py-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">90 min</p>
                    <p className="text-2xl font-bold text-burgundy">{plan.time90}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gym Access Add-on */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <div className="bg-burgundy text-white rounded-xl p-8 shadow-lg">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0">
                <div className="bg-white/20 p-4 rounded-lg">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-bebas text-3xl tracking-wide mb-2">Fitness City Gym Access</h4>
                <p className="text-white/90 mb-4">Unlock access to our partner facility for every scheduled training session</p>
                <p className="text-sm text-white/75 mb-4">Available exclusively as an add-on to any monthly plan</p>
                <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg">
                  <span className="text-3xl font-bold">+$40</span>
                  <span className="text-lg">/month</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Group Training */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="font-bebas text-3xl text-gray-900 tracking-wide mb-3 text-center">Group Training</h3>
          <p className="text-center text-gray-600 mb-6">2-6 athletes • 60 minutes only</p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {groupTraining.map((option, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
                <h4 className="font-bold text-lg text-gray-900 mb-2">{option.name}</h4>
                {option.sessions && <p className="text-sm text-gray-600 mb-3">{option.sessions}</p>}
                <div className="mb-2">
                  <span className="text-3xl font-bold text-burgundy">{option.price}</span>
                  <span className="text-gray-600">{option.subtitle}</span>
                </div>
                {option.total && <p className="text-sm text-gray-500">{option.total}</p>}
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 text-sm mt-6 italic">
            Train with friends while receiving individualized coaching
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="#contact"
            className="inline-block bg-burgundy text-white px-8 py-4 rounded-lg font-semibold hover:bg-burgundy-dark transition-all hover:shadow-lg hover:scale-105"
          >
            Book Your Training
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
