import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  tamilSubtitle?: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  tamilSubtitle,
  description,
  align = 'center',
  light = false,
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl'}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-3 ${
          light 
            ? 'bg-white/15 text-white border border-white/20' 
            : 'bg-brand-secondary/15 text-brand-primary border border-brand-secondary/25'
        }`}>
          <span className="w-2 h-2 rounded-full bg-brand-accent"></span>
          <span>{badge}</span>
        </div>
      )}
      
      <h2 className={`text-3xl sm:text-4xl lg:text-4xl font-extrabold tracking-tight leading-tight ${
        light ? 'text-white' : 'text-brand-text'
      }`}>
        {title}
      </h2>

      {tamilSubtitle && (
        <p className={`mt-1 text-sm md:text-base font-medium ${
          light ? 'text-brand-accent' : 'text-brand-secondary'
        }`}>
          {tamilSubtitle}
        </p>
      )}

      {description && (
        <p className={`mt-3.5 text-base sm:text-lg leading-relaxed ${
          light ? 'text-white/80' : 'text-brand-text-muted'
        }`}>
          {description}
        </p>
      )}
    </div>
  );
};
