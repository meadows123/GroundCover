import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export const PHONE_DISPLAY = '07510 359770';
export const PHONE_TEL = 'tel:+447510359770';
export const LOGO = '/images/home/gc-logo.png';

const navLink = 'no-underline text-[#353D1C] hover:text-[#5C6A26]';

// Top wave shared by every page.
export const TopWave = () => (
  <svg viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" className="block w-full h-20 bg-white">
    <g transform="translate(0 90) scale(1 -1)">
      <path d="M0 45 C 360 13 720 71 1080 39 C 1260 22 1360 26 1440 19 L1440 90 L0 90 Z" fill="#5C6A26" />
      <path d="M0 71 C 400 45 760 84 1100 61 C 1280 50 1380 53 1440 48 L1440 90 L0 90 Z" fill="#6F7D30" />
    </g>
  </svg>
);

// The site uses HashRouter, so "#section" hrefs would change the route.
// On the home page we scroll; elsewhere we go home and ask it to scroll.
export const useSectionLink = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (id) => (e) => {
    e.preventDefault();
    if (pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/', { state: { scrollTo: id } });
    }
  };
};

const SiteHeader = () => {
  const go = useSectionLink();
  const { pathname } = useLocation();
  const current = (path) => (pathname === path ? 'text-[#5C6A26] underline decoration-[#FFCC00] decoration-2 underline-offset-[6px]' : '');

  return (
    <div className="font-['Inter',system-ui,sans-serif] text-[#1E1F14]">
      <TopWave />
      <header className="bg-white border-b border-[#EBE5CD]">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3.5 no-underline text-[#1E1F14]">
            <img src={LOGO} alt="Ground Cover logo" className="w-[60px] h-[60px] block" />
            <span className="flex flex-col gap-0.5">
              <span className="font-bold text-lg tracking-[-0.01em]">Ground Cover Garden Care Ltd</span>
              <span className="text-xs tracking-[0.14em] uppercase text-[#55554C]">Landscaping · Grounds maintenance</span>
            </span>
          </Link>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px] font-medium">
            <a href="#services" onClick={go('services')} className={navLink}>Services</a>
            <a href="#work" onClick={go('work')} className={navLink}>Our work</a>
            <a href="#standards" onClick={go('standards')} className={navLink}>Our standards</a>
            <Link to="/gallery" className={`${navLink} ${current('/gallery')}`}>Gallery</Link>
            <Link to="/about" className={`${navLink} ${current('/about')}`}>About</Link>
            <a href="#contact" onClick={go('contact')} className={navLink}>Contact</a>
            <a href={PHONE_TEL} className={`${navLink} font-semibold`}>{PHONE_DISPLAY}</a>
            <a
              href="#contact"
              onClick={go('contact')}
              className="no-underline bg-[#353D1C] hover:bg-[#4A5427] text-white px-5 py-3 rounded-[10px] font-semibold min-h-[44px] box-border inline-flex items-center transition-colors"
            >
              Get a quote
            </a>
          </nav>
        </div>
      </header>
    </div>
  );
};

export default SiteHeader;
