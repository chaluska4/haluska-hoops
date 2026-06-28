'use client';

import { motion } from 'framer-motion';
import { Award, Heart, TrendingUp } from 'lucide-react';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-gradient-to-br from-burgundy to-burgundy-dark rounded-2xl overflow-hidden shadow-2xl relative">
              <Image
                src="/coach-photo.jpg"
                alt="Colin Haluska - Basketball Coach"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-burgundy text-white p-8 rounded-xl shadow-xl">
              <p className="font-bebas text-5xl">5+</p>
              <p className="text-sm font-medium">Years Experience</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-burgundy font-semibold text-lg mb-2">About</p>
            <h2 className="font-bebas text-5xl md:text-6xl text-gray-900 tracking-wide mb-6">
              Meet Colin Haluska
            </h2>
            
            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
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

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <Award className="w-10 h-10 mx-auto mb-2 text-burgundy" />
                <p className="text-sm font-semibold text-gray-700">Certified Coach</p>
              </div>
              <div className="text-center">
                <TrendingUp className="w-10 h-10 mx-auto mb-2 text-burgundy" />
                <p className="text-sm font-semibold text-gray-700">Proven Results</p>
              </div>
              <div className="text-center">
                <Heart className="w-10 h-10 mx-auto mb-2 text-burgundy" />
                <p className="text-sm font-semibold text-gray-700">Player-First</p>
              </div>
            </div>

            <a
              href="#contact"
              className="inline-block bg-burgundy text-white px-8 py-3 rounded-md font-semibold hover:bg-burgundy-dark transition-all hover:shadow-lg hover:scale-105"
            >
              Train With Me
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
