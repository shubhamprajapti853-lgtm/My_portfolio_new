import { useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { cn } from '@/utils/cn';

interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Applies a lightweight CSS-transform magnetic offset on desktop fine pointers.
 */
export function MagneticWrap({ children, className, strength = 0.22 }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isFinePointer = useMediaQuery('(pointer: fine)');
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const enabled = !prefersReduced && isFinePointer;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    if (offset.x !== 0 || offset.y !== 0) {
      setOffset({ x: 0, y: 0 });
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: enabled ? `translate3d(${offset.x}px, ${offset.y}px, 0)` : undefined,
      }}
      className={cn('inline-block transition-transform duration-200 ease-out', className)}
    >
      {children}
    </div>
  );
}
