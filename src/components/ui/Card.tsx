import { ReactNode, CSSProperties } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glass?: boolean;
  style?: CSSProperties;
}

export function Card({ children, className = '', hover = false, glass = false, style }: CardProps) {
  const baseClasses = 'rounded-xl transition-all duration-300';
  const hoverClasses = hover ? 'hover:scale-105 hover:shadow-xl cursor-pointer' : '';
  const glassClasses = glass ? 'glass-effect shadow-glass' : 'bg-white shadow-soft';

  return (
    <div className={`${baseClasses} ${glassClasses} ${hoverClasses} ${className}`} style={style}>
      {children}
    </div>
  );
}
