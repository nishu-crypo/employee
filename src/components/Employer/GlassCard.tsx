import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover3D?: boolean;
  gradient?: boolean;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  className = '', 
  hover3D = false,
  gradient = false,
  onClick 
}) => {
  return (
    <div
      className={`
        bg-white/30 backdrop-blur-lg border border-white/20 rounded-2xl shadow-xl
        ${hover3D ? 'hover:shadow-2xl transform hover:scale-105 transition-all duration-300' : ''}
        ${gradient ? 'bg-gradient-to-br from-white/40 to-white/10 border-gradient-to-r from-indigo-500/30 to-purple-500/30' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default GlassCard;