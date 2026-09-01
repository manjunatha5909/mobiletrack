import { useState, useRef, useCallback } from 'react';
import { playHoverTick } from './SoundEffects';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 12,
  perspective = 1000,
  glare = true,
  scale = 1.02,
  style = {},
  onClick,
  ...props
}) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState({
    transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
    transition: 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)',
  });
  const [glareStyle, setGlareStyle] = useState({
    opacity: 0,
    background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)',
  });
  const ticking = useRef(false);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    if (!ticking.current) {
      ticking.current = true;
      requestAnimationFrame(() => {
        const card = cardRef.current;
        if (!card) {
          ticking.current = false;
          return;
        }
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const percentX = (x - centerX) / centerX;
        const percentY = (y - centerY) / centerY;

        const rotateX = -percentY * maxTilt;
        const rotateY = percentX * maxTilt;

        setTransformStyle({
          transform: `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
          transition: 'transform 0.1s ease-out',
        });

        if (glare) {
          const glareX = (x / rect.width) * 100;
          const glareY = (y / rect.height) * 100;
          setGlareStyle({
            opacity: 0.22,
            background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(0, 242, 254, 0.45) 0%, rgba(121, 40, 202, 0.15) 45%, rgba(0,0,0,0) 80%)`,
          });
        }
        ticking.current = false;
      });
    }
  }, [maxTilt, perspective, glare, scale]);

  const handleMouseEnter = () => {
    playHoverTick();
  };

  const handleMouseLeave = () => {
    setTransformStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
    });
    setGlareStyle((prev) => ({
      ...prev,
      opacity: 0,
    }));
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card-container ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transformStyle: 'preserve-3d',
        ...transformStyle,
        ...style,
      }}
      {...props}
    >
      {glare && (
        <div
          className="tilt-card-glare"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            borderRadius: 'inherit',
            zIndex: 10,
            transition: 'opacity 0.4s ease',
            ...glareStyle,
          }}
        />
      )}
      {children}
    </div>
  );
}

