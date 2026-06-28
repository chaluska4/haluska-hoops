'use client';

import { motion } from 'framer-motion';
import { Instagram as InstagramIcon } from 'lucide-react';
import { useEffect } from 'react';

const Instagram = () => {
  useEffect(() => {
    const win = window as Window & {
      instgrm?: { Embeds: { process: () => void } };
    };

    // If the embed script is already loaded, just (re)process the posts.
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
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-burgundy font-semibold text-lg mb-2">Follow The Journey</p>
          <h2 className="font-bebas text-5xl md:text-7xl text-gray-900 tracking-wide mb-4">
            @HaluskaHoops
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-8">
            Watch training sessions, athlete highlights, and tips on Instagram
          </p>
          <a
            href="https://instagram.com/haluskahoops"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-xl transition-all hover:scale-105"
          >
            <InstagramIcon className="w-5 h-5" />
            Follow on Instagram
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col flex-wrap items-center justify-center gap-8 sm:flex-row sm:items-start"
        >
          {/* Instagram Post 1 */}
          <div className="w-full max-w-[350px]">
            <blockquote 
              className="instagram-media" 
              data-instgrm-captioned 
              data-instgrm-permalink="https://www.instagram.com/p/DZqM3TZHFem/?utm_source=ig_embed&amp;utm_campaign=loading" 
              data-instgrm-version="14"
              style={{
                background: '#FFF',
                border: 0,
                borderRadius: '8px',
                boxShadow: '0 4px 12px 0 rgba(0,0,0,0.1)',
                margin: 0,
                maxWidth: '350px',
                minWidth: '300px',
                padding: 0,
                width: '100%'
              }}
            />
          </div>

          {/* Instagram Post 2 */}
          <div className="w-full max-w-[350px]">
            <blockquote 
              className="instagram-media" 
              data-instgrm-captioned 
              data-instgrm-permalink="https://www.instagram.com/p/DZ6BSrEFVb7/?utm_source=ig_embed&amp;utm_campaign=loading" 
              data-instgrm-version="14"
              style={{
                background: '#FFF',
                border: 0,
                borderRadius: '8px',
                boxShadow: '0 4px 12px 0 rgba(0,0,0,0.1)',
                margin: 0,
                maxWidth: '350px',
                minWidth: '300px',
                padding: 0,
                width: '100%'
              }}
            />
          </div>

          {/* Instagram Post 3 */}
          <div className="w-full max-w-[350px]">
            <blockquote 
              className="instagram-media" 
              data-instgrm-captioned 
              data-instgrm-permalink="https://www.instagram.com/p/DaHY3jrlVcc/?utm_source=ig_embed&amp;utm_campaign=loading" 
              data-instgrm-version="14"
              style={{
                background: '#FFF',
                border: 0,
                borderRadius: '8px',
                boxShadow: '0 4px 12px 0 rgba(0,0,0,0.1)',
                margin: 0,
                maxWidth: '350px',
                minWidth: '300px',
                padding: 0,
                width: '100%'
              }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 mb-4">See more training content on Instagram</p>
          <a
            href="https://instagram.com/haluskahoops"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-burgundy font-semibold hover:underline"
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
