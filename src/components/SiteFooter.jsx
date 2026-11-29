import React from 'react';
import { Link } from 'react-router-dom';
import { LOGO } from '@/components/SiteHeader';

const SiteFooter = () => (
  <footer className="font-['Inter',system-ui,sans-serif] bg-[#6F7D30] text-white text-sm">
    <div className="max-w-[1200px] mx-auto px-6 pt-2 pb-6 flex flex-wrap justify-between items-center gap-4">
      <span className="flex items-center gap-2.5">
        <img src={LOGO} alt="" className="w-7 h-7 block" />
        <span>
          <strong>Ground Cover Garden Care Ltd</strong> · Registered in England &amp; Wales
        </span>
      </span>
      <span className="flex flex-wrap gap-x-4 gap-y-1">
        <span>Chepstow · Bristol · South Wales · South West</span>
        <Link to="/survey" className="text-white underline-offset-2 hover:underline">Customer survey</Link>
      </span>
    </div>
    <div className="h-3 bg-[#FFCC00]" />
  </footer>
);

// Green wave that sits above the footer on pages without the dark contact band.
export const FooterWave = () => (
  <svg viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true" className="block w-full h-[100px]">
    <path d="M0 70 C 360 20 720 110 1080 60 C 1260 35 1360 40 1440 30 L1440 140 L0 140 Z" fill="#5C6A26" />
    <path d="M0 110 C 400 70 760 130 1100 95 C 1280 78 1380 82 1440 75 L1440 140 L0 140 Z" fill="#6F7D30" />
  </svg>
);

export default SiteFooter;
