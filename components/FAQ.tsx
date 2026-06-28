'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What age groups do you train?',
      answer: 'I work with athletes of all ages, from elementary school through adults. Training is customized based on age, skill level, and individual development needs.',
    },
    {
      question: 'Where are training sessions held?',
      answer: 'All training takes place at 22 Fitness in Matawan, New Jersey. The facility features professional basketball courts and a fully equipped strength training area.',
    },
    {
      question: 'What should athletes bring to sessions?',
      answer: 'Athletes should bring basketball shoes, workout clothes, a water bottle, and a positive attitude. All training equipment is provided.',
    },
    {
      question: 'How long are training sessions?',
      answer: 'All training sessions are 60 minutes. This allows time for proper warm-up, focused skill work, strength training, and cool-down.',
    },
    {
      question: 'Can I try a session before committing to a package?',
      answer: 'Absolutely! I offer an Initial Assessment ($50) or Drop-In Session ($75) so you can experience the training before purchasing a package.',
    },
    {
      question: 'What makes your training different from other trainers?',
      answer: "I combine basketball skill development with sports performance training. You're not just working on your shot—you're also building the strength, speed, and athleticism to elevate your entire game.",
    },
    {
      question: 'Do you offer group training?',
      answer: 'Yes! Group training and team packages are available. Contact me directly to discuss group rates and scheduling.',
    },
    {
      question: 'How often should athletes train?',
      answer: "For best results, I recommend 2-3 sessions per week. Consistency is key to improvement. Monthly unlimited packages are perfect for dedicated athletes.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">Questions</p>
          <h2 className="font-bebas text-5xl md:text-7xl text-gray-900 tracking-wide mb-4">
            Frequently Asked
          </h2>
          <p className="text-gray-600 text-lg">
            Everything you need to know about training
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-burgundy flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-burgundy flex-shrink-0" />
                )}
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
