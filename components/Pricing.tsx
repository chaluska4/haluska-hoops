'use client';

import { motion } from 'framer-motion';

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
    { name: 'Standard', sessions: '4 sessions/month (once per week)', time60: '$225/mo', time90: '$325/mo' },
    { name: 'Serious', sessions: '8 sessions/month (twice per week)', time60: '$420/mo', time90: '$620/mo' },
  ];

  const groupTraining = [
    { name: 'Drop-In', price: '$40', subtitle: '/athlete' },
    { name: 'Starter Package', sessions: '5 sessions', price: '$35', subtitle: '/athlete', total: '$175 total' },
    { name: 'Commitment Package', sessions: '10 sessions', price: '$30', subtitle: '/athlete', total: '$300 total' },
  ];

  const PriceRow = ({ time60, time90 }: { time60: string; time90: string }) => (
    <div className="grid grid-cols-2 gap-2 sm:gap-4">
      <div className="text-center py-3 bg-gray-50 rounded-lg">
        <p className="text-xs sm:text-sm text-gray-600 mb-1">60 min</p>
        <p className="text-xl sm:text-2xl font-bold text-burgundy">{time60}</p>
      </div>
      <div className="text-center py-3 bg-gray-50 rounded-lg">
        <p className="text-xs sm:text-sm text-gray-600 mb-1">90 min</p>
        <p className="text-xl sm:text-2xl font-bold text-burgundy">{time90}</p>
      </div>
    </div>
  );

  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-16"
        >
          <p className="section-label">Investment</p>
          <h2 className="section-title mb-3 sm:mb-4">Training Packages</h2>
          <p className="section-subtitle">
            Flexible options designed for every athlete&apos;s commitment level
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12"
        >
          <h3 className="font-bebas text-2xl sm:text-3xl text-gray-900 tracking-wide mb-4 sm:mb-6 text-center">
            Single Sessions
          </h3>
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {singleSessions.map((session, index) => (
              <div key={index} className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h4 className="font-bold text-lg sm:text-xl text-gray-900">{session.name}</h4>
                    <p className="text-sm text-gray-600">{session.description}</p>
                  </div>
                  {session.badge && (
                    <span className="bg-burgundy text-white px-2.5 py-1 rounded text-[10px] sm:text-xs font-semibold whitespace-nowrap">
                      {session.badge}
                    </span>
                  )}
                </div>
                <PriceRow time60={session.time60} time90={session.time90} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12"
        >
          <h3 className="font-bebas text-2xl sm:text-3xl text-gray-900 tracking-wide mb-4 sm:mb-6 text-center">
            Packages
          </h3>
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-4 sm:p-6 shadow-sm relative ${
                  pkg.popular ? 'border-2 border-burgundy' : 'border border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-burgundy text-white px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold">
                    BEST VALUE
                  </div>
                )}
                <div className="mb-4">
                  <h4 className="font-bold text-lg sm:text-xl text-gray-900">{pkg.name}</h4>
                  <p className="text-sm text-gray-600">{pkg.sessions}</p>
                  <p className="text-xs text-burgundy font-semibold mt-1">{pkg.savings}</p>
                </div>
                <PriceRow time60={pkg.time60} time90={pkg.time90} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12"
        >
          <h3 className="font-bebas text-2xl sm:text-3xl text-gray-900 tracking-wide mb-4 sm:mb-6 text-center">
            Monthly Plans
          </h3>
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {monthlyPlans.map((plan, index) => (
              <div key={index} className="bg-white rounded-xl p-4 sm:p-6 shadow-sm border border-gray-100">
                <div className="mb-4">
                  <h4 className="font-bold text-lg sm:text-xl text-gray-900">{plan.name}</h4>
                  <p className="text-sm text-gray-600 leading-snug">{plan.sessions}</p>
                </div>
                <PriceRow time60={plan.time60} time90={plan.time90} />
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="bg-burgundy text-white rounded-xl p-5 sm:p-8 shadow-lg">
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="flex-shrink-0">
                <div className="bg-white/20 p-3 sm:p-4 rounded-lg">
                  <svg className="w-7 h-7 sm:w-8 sm:h-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h4 className="font-bebas text-2xl sm:text-3xl tracking-wide mb-2">Fitness City Gym Access</h4>
                <p className="text-white/90 text-sm sm:text-base mb-3 sm:mb-4">
                  Unlock access to our partner facility for every scheduled training session
                </p>
                <p className="text-xs sm:text-sm text-white/75 mb-4">
                  Available exclusively as an add-on to any monthly plan
                </p>
                <div className="inline-block bg-white/20 backdrop-blur-sm px-5 py-2.5 sm:px-6 sm:py-3 rounded-lg">
                  <span className="text-2xl sm:text-3xl font-bold">+$40</span>
                  <span className="text-base sm:text-lg">/month</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="font-bebas text-2xl sm:text-3xl text-gray-900 tracking-wide mb-2 sm:mb-3 text-center">
            Group Training
          </h3>
          <p className="text-center text-gray-600 text-sm sm:text-base mb-5 sm:mb-6">
            2-6 athletes • 60 minutes only
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {groupTraining.map((option, index) => (
              <div key={index} className="bg-white rounded-xl p-5 sm:p-6 shadow-sm border border-gray-100 text-center">
                <h4 className="font-bold text-base sm:text-lg text-gray-900 mb-2">{option.name}</h4>
                {option.sessions && <p className="text-sm text-gray-600 mb-3">{option.sessions}</p>}
                <div className="mb-2">
                  <span className="text-2xl sm:text-3xl font-bold text-burgundy">{option.price}</span>
                  <span className="text-gray-600 text-sm sm:text-base">{option.subtitle}</span>
                </div>
                {option.total && <p className="text-sm text-gray-500">{option.total}</p>}
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 text-xs sm:text-sm mt-5 sm:mt-6 italic px-4">
            Train with friends while receiving individualized coaching
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-10 sm:mt-12 text-center"
        >
          <a href="#contact" className="btn-primary w-full sm:w-auto">
            Book Your Training
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
