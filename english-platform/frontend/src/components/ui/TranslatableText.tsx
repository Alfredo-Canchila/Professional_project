import React, { useState } from 'react';

interface TranslatableTextProps {
  en: React.ReactNode;
  es: React.ReactNode;
  className?: string; // Wrapper class
  textClassName?: string; // Text styling class
  underline?: boolean;
}

export const TranslatableText: React.FC<TranslatableTextProps> = ({ 
  en, 
  es, 
  className = '', 
  textClassName = '',
  underline = true
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <span 
      className={`relative inline-block cursor-help group ${className}`}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <span className={`${textClassName} ${underline ? 'border-b border-dashed border-primary-300 hover:border-primary-500' : ''} transition-colors`}>
        {en}
      </span>
      
      {/* Tooltip */}
      {showTooltip && (
        <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-4 py-2 text-sm font-semibold tracking-wide text-white bg-gray-900 rounded-xl shadow-xl whitespace-nowrap z-50 pointer-events-none animate-in fade-in zoom-in duration-200">
          {es}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></span>
        </span>
      )}
    </span>
  );
};
