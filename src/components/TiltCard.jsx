import { useRef, useState } from 'react';
import { useExperience } from '../hooks/useCapabilities';

export function TiltCard({ children, className = '', maxTilt = 7 }) {
  const { prefersReducedMotion, isMobile } = useExperience();
  const ref = useRef(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');

  const handleMove = (e) => {
    if (prefersReducedMotion || isMobile || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(
      `perspective(900px) rotateX(${(-py * maxTilt * 2).toFixed(2)}deg) rotateY(${(px * maxTilt * 2).toFixed(2)}deg) translateY(-2px)`
    );
  };

  const handleLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
      style={{ transform }}
    >
      {children}
    </div>
  );
}
