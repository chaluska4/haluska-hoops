'use client';

import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="font-bebas text-3xl tracking-wider text-burgundy mb-2">
              HALUSKA HOOPS
            </h3>
            <p className="text-gray-400 text-sm">
              Basketball & Sports Performance Training
            </p>
          </div>

          {/* Social */}
          <div className="flex gap-3">
            <a
              href="https://instagram.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-3 rounded-lg hover:bg-burgundy transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com/haluskahoops"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 p-3 rounded-lg hover:bg-burgundy transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-400">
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
