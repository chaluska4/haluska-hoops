'use client';

import { Phone } from 'lucide-react';

const MobileCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex gap-3 max-w-lg mx-auto">
        <a
          href="tel:732-778-4730"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-burgundy px-4 py-3.5 text-sm font-semibold text-burgundy active:scale-[0.98] transition-transform"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <a
          href="#contact"
          className="flex flex-1 items-center justify-center rounded-xl bg-burgundy px-4 py-3.5 text-sm font-semibold text-white active:scale-[0.98] transition-transform"
        >
          Book Session
        </a>
      </div>
    </div>
  );
};

export default MobileCTA;
