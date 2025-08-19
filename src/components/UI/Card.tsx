import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  hover = false,
  glass = false 
}) => {
  const baseClasses = 'rounded-xl shadow-sm transition-all duration-150';
  const hoverClasses = hover ? 'hover:shadow-md hover:-translate-y-0.5' : '';
  const glassClasses = glass 
    ? 'bg-white/70 backdrop-blur-xs border border-white/20' 
    : 'bg-white border border-gray-100';
  
  return (
    <div className={`${baseClasses} ${hoverClasses} ${glassClasses} ${className}`}>
      {children}
    </div>
  );
};