'use client';

import { Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8 pb-[max(2rem,calc(5rem+env(safe-area-inset-bottom)))] md:pb-8">
      <div className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 sm:gap-6 mb-5 sm:mb-6">
          <div className="text-center md:text-left">
            <h3 className="font-bebas text-2xl sm:text-3xl tracking-wider text-burgundy mb-1 sm:mb-2">
              HALUSKA HOOPS
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm">
              Basketball & Sports Performance Training
            </p>
          </div>

          <div className="flex gap-3">
            <a
              href="https://instagram.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-3 rounded-lg hover:bg-burgundy transition-colors active:scale-95"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-3 rounded-lg hover:bg-burgundy transition-colors active:scale-95"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 sm:pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-400 text-center md:text-left">
            <p>© {currentYear} Haluska Hoops. All rights reserved.</p>
            <p>
              Proud Partner of <span className="text-burgundy font-semibold">22 Fitness</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
