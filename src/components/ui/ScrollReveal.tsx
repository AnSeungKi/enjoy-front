'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

type AnimationVariant = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in' | 'fade';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: AnimationVariant;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
}

const variantClasses: Record<AnimationVariant, { hidden: string; visible: string }> = {
  'fade-up': {
    hidden: 'translate-y-8 opacity-0',
    visible: 'translate-y-0 opacity-100',
  },
  'fade-down': {
    hidden: '-translate-y-8 opacity-0',
    visible: 'translate-y-0 opacity-100',
  },
  'fade-left': {
    hidden: 'translate-x-8 opacity-0',
    visible: 'translate-x-0 opacity-100',
  },
  'fade-right': {
    hidden: '-translate-x-8 opacity-0',
    visible: 'translate-x-0 opacity-100',
  },
  'zoom-in': {
    hidden: 'scale-95 opacity-0',
    visible: 'scale-100 opacity-100',
  },
  fade: {
    hidden: 'opacity-0',
    visible: 'opacity-100',
  },
};

export default function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  duration = 600,
  className = '',
  once = true,
}: ScrollRevealProps) {
  const [ref, isVisible] = useScrollReveal<HTMLDivElement>({ once });
  const v = variantClasses[variant];

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${isVisible ? v.visible : v.hidden} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
