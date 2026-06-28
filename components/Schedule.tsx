'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';

const Schedule = () => {
  const weeklySchedule = [
    { day: 'Monday', slots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'] },
    { day: 'Tuesday', slots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'] },
    { day: 'Wednesday', slots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'] },
    { day: 'Thursday', slots: ['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'] },
    { day: 'Friday', slots: ['5:00 PM', '6:00 PM', '7:00 PM'] },
    { day: 'Saturday', slots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM'] },
    { day: 'Sunday', slots: ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM'] },
  ];

  return (
    <section id="schedule" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">Availability</p>
          <h2 className="font-bebas text-5xl md:text-7xl text-gray-900 tracking-wide mb-4">
            Weekly Schedule
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Regular training times at 22 Fitness in Matawan, NJ
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {weeklySchedule.map((day, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100"
            >
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
                <Calendar className="w-5 h-5 text-burgundy" />
                <h3 className="font-bebas text-2xl text-gray-900 tracking-wide">
                  {day.day}
                </h3>
              </div>
              
              <div className="space-y-2">
                {day.slots.map((slot, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-gray-600 py-2 px-3 bg-gray-50 rounded-lg"
                  >
                    <Clock className="w-4 h-4 text-burgundy" />
                    <span className="text-sm font-medium">{slot}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-gray-600 mb-6">
            Schedule is updated weekly. Additional times may be available upon request.
          </p>
          <a
            href="#contact"
            className="inline-block bg-burgundy text-white px-8 py-4 rounded-md font-semibold hover:bg-burgundy-dark transition-all hover:shadow-lg hover:scale-105"
          >
            Book Your Session
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Schedule;
