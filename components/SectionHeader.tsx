
import React from 'react';
import { Flower2 } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, centered = true }) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}>
      <div className={`flex items-center gap-4 mb-6 ${centered ? 'justify-center' : ''}`}>
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold" />
        <div className="text-gold flex items-center gap-2">
            <Flower2 className="w-4 h-4 rotate-45" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">Tradition</span>
            <Flower2 className="w-4 h-4 -rotate-45" />
        </div>
        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold" />
      </div>
      <h2 className="font-serif text-3xl md:text-5xl text-templeGreen mb-6">{title}</h2>
      {subtitle && <p className="text-mutedText max-w-2xl mx-auto leading-relaxed text-lg font-light">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
