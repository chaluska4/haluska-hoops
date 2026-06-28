'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Parent',
      rating: 5,
      text: "Colin has been incredible for my son's development. His confidence has skyrocketed and his skills have improved dramatically in just a few months.",
      image: null,
    },
    {
      name: 'Marcus Johnson',
      role: 'High School Athlete',
      rating: 5,
      text: "Training with Colin helped me make varsity as a sophomore. His attention to detail and knowledge of the game is unmatched.",
      image: null,
    },
    {
      name: 'Jennifer Park',
      role: 'Parent',
      rating: 5,
      text: "My daughter looks forward to every session. Colin creates a positive environment where athletes are challenged but also feel supported.",
      image: null,
    },
    {
      name: 'David Rodriguez',
      role: 'AAU Player',
      rating: 5,
      text: "The combination of skills training and strength work has made me so much more explosive. I'm getting recruited by colleges now.",
      image: null,
    },
    {
      name: 'Lisa Chen',
      role: 'Parent',
      rating: 5,
      text: "Professional, punctual, and genuinely cares about each athlete. Best investment we've made in our daughter's basketball career.",
      image: null,
    },
    {
      name: 'Tyler Washington',
      role: 'College Prospect',
      rating: 5,
      text: "Colin's training gave me the edge I needed. His knowledge of both basketball and strength training is what sets him apart.",
      image: null,
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-burgundy/20 to-transparent" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-16"
        >
          <p className="text-burgundy font-semibold text-sm sm:text-base md:text-lg mb-2">Success Stories</p>
          <h2 className="section-title-light mb-3 sm:mb-4">
            Athlete & Parent Reviews
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
            Real results from real athletes and families
          </p>
        </motion.div>

        {/* Mobile: horizontal swipe carousel */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="w-[85vw] max-w-[340px] flex-shrink-0 snap-center bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10"
              >
                <Quote className="w-8 h-8 text-burgundy mb-3" />

                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-burgundy fill-current" />
                  ))}
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-5 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                <div className="border-t border-white/10 pt-3">
                  <p className="text-white font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-gray-400 text-xs">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-3">Swipe to read more reviews</p>
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 lg:p-8 border border-white/10 hover:bg-white/10 transition-all"
            >
              <Quote className="w-10 h-10 text-burgundy mb-4" />

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-burgundy fill-current" />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="border-t border-white/10 pt-4">
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-gray-400 text-sm">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
