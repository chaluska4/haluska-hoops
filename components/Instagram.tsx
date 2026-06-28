'use client';

import { motion } from 'framer-motion';
import { Instagram as InstagramIcon } from 'lucide-react';
import { useEffect } from 'react';

const posts = [
  'https://www.instagram.com/p/DZqM3TZHFem/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/p/DZ6BSrEFVb7/?utm_source=ig_embed&utm_campaign=loading',
  'https://www.instagram.com/p/DaHY3jrlVcc/?utm_source=ig_embed&utm_campaign=loading',
];

const Instagram = () => {
  useEffect(() => {
    const win = window as Window & {
      instgrm?: { Embeds: { process: () => void } };
    };

    if (win.instgrm) {
      win.instgrm.Embeds.process();
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <section className="section-padding bg-gray-50 overflow-hidden">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-16"
        >
          <p className="section-label">Follow The Journey</p>
          <h2 className="section-title mb-3 sm:mb-4">@HaluskaHoops</h2>
          <p className="section-subtitle mb-6 sm:mb-8">
            Watch training sessions, athlete highlights, and tips on Instagram
          </p>
          <a
            href="https://instagram.com/haluskahoops"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3.5 sm:px-8 sm:py-4 rounded-full font-semibold text-sm sm:text-base w-full sm:w-auto max-w-xs sm:max-w-none mx-auto"
          >
            <InstagramIcon className="w-5 h-5" />
            Follow on Instagram
          </a>
        </motion.div>

        {/* Mobile: horizontal swipe carousel */}
        <div className="md:hidden -mx-4 px-4">
          <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide">
            {posts.map((permalink) => (
              <div key={permalink} className="w-[85vw] max-w-[320px] flex-shrink-0 snap-center">
                <blockquote
                  className="instagram-media"
                  data-instgrm-captioned
                  data-instgrm-permalink={permalink}
                  data-instgrm-version="14"
                />
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-3">Swipe to see more posts</p>
        </div>

        {/* Desktop: centered row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="hidden md:flex flex-wrap items-start justify-center gap-6 lg:gap-8"
        >
          {posts.map((permalink) => (
            <div key={permalink} className="w-full max-w-[320px] lg:max-w-[350px]">
              <blockquote
                className="instagram-media"
                data-instgrm-captioned
                data-instgrm-permalink={permalink}
                data-instgrm-version="14"
              />
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-8 sm:mt-12"
        >
          <p className="text-gray-500 text-sm sm:text-base mb-3 sm:mb-4">See more training content on Instagram</p>
          <a
            href="https://instagram.com/haluskahoops"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-burgundy font-semibold text-sm sm:text-base hover:underline py-2"
          >
            <InstagramIcon className="w-5 h-5" />
            View Full Profile
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Instagram;
