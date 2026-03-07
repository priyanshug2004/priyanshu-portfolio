
import React from 'react';
import { BRANDS } from '../constants';

const Brands: React.FC = () => {
  return (
    <section className="py-24 border-y border-white/5 bg-surface/30">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <p className="text-center text-xs font-mono uppercase tracking-[0.3em] text-textSecondary mb-12">Trusted by Global Giants</p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 items-center justify-items-center opacity-30 hover:opacity-100 transition-opacity duration-500">
          {BRANDS.map((brand) => (
            <div key={brand.id} className="h-8 md:h-12 w-full flex items-center justify-center grayscale hover:grayscale-0 transition-all cursor-pointer">
              <img src={brand.logo} alt={brand.name} className="h-full object-contain filter invert" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Brands;
