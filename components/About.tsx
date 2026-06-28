'use client';

import { motion } from 'framer-motion';
import { Award, Heart, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative max-w-md mx-auto md:max-w-none w-full"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-burgundy to-burgundy-dark rounded-2xl overflow-hidden shadow-xl relative">
              <Image
                src="/coach-photo.jpg"
                alt="Colin Haluska - Basketball Coach"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 90vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 right-4 sm:-bottom-6 sm:-right-6 bg-burgundy text-white px-5 py-4 sm:p-8 rounded-xl shadow-xl">
              <p className="font-bebas text-4xl sm:text-5xl leading-none">5+</p>
              <p className="text-xs sm:text-sm font-medium mt-1">Years Experience</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="section-label">About</p>
            <h2 className="section-title mb-4 sm:mb-6">Meet Colin Haluska</h2>

            <div className="space-y-3 sm:space-y-4 text-gray-600 text-base sm:text-[1.05rem] leading-relaxed mb-6 sm:mb-8">
              <p>
                As a dedicated basketball trainer and sports performance coach, I specialize in developing complete athletes who excel both on and off the court.
              </p>
              <p>
                My approach combines technical basketball skill development with strength training, speed work, and athletic conditioning to create well-rounded players ready for the next level.
              </p>
              <p>
                Every athlete receives personalized attention, detailed feedback, and a training plan designed specifically for their goals and development needs.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-6 mb-6 sm:mb-8">
              {[
                { icon: Award, label: 'Certified Coach' },
                { icon: TrendingUp, label: 'Proven Results' },
                { icon: Heart, label: 'Player-First' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="text-center">
                  <Icon className="w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-1.5 sm:mb-2 text-burgundy" />
                  <p className="text-[11px] sm:text-sm font-semibold text-gray-700 leading-tight">{label}</p>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-primary w-full sm:w-auto">
              Train With Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
