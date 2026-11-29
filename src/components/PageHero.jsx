import React from 'react';

// Page title block in the same style as the home page hero.
const PageHero = ({ eyebrow, title, children }) => (
  <section className="bg-white font-['Inter',system-ui,sans-serif]">
    <div className="max-w-[880px] mx-auto px-6 pt-16 md:pt-[88px] pb-14 flex flex-col gap-[22px] items-center text-center">
      <div className="w-24 h-1.5 bg-[#FFCC00]" />
      <p className="m-0 text-[13px] font-bold tracking-[0.14em] uppercase text-[#7A6C14]">{eyebrow}</p>
      <h1 className="m-0 text-[clamp(40px,6vw,68px)] leading-none tracking-[-0.04em] font-extrabold text-[#1E1F14]">{title}</h1>
      {children && <p className="m-0 max-w-[680px] text-[#55554C] text-[19px]">{children}</p>}
    </div>
  </section>
);

export default PageHero;
