import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../context/useTheme';

export default function CustomCursor() {
  const { darkMode } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [isText, setIsText] = useState(false);
  const [clicked, setClicked] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);

  // Position tracking references for 60fps hardware-accelerated lerp
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const requestRef = useRef(null);

  useEffect(() => {
    // Only enable on devices with a mouse/fine pointer (never on touchscreens)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) {
      setEnabled(false);
      return;
    }
    setEnabled(true);

    const handleMouseMove = (e) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target;
      if (target) {
        const isInteractive = Boolean(
          target.closest('a, button, [role="button"], [role="link"], .cursor-pointer, input[type="submit"], input[type="button"]')
        );
        const isTextInput = Boolean(
          target.closest('input[type="text"], input[type="email"], textarea')
        );

        setHovered(isInteractive);
        setIsText(isTextInput);
      }
    };

    const handleMouseDown = () => {
      setClicked(true);
    };

    const handleMouseUp = () => {
      setClicked(false);
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    const handleMouseEnter = () => {
      setVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    // Animation frame loop with spring interpolation
    const animate = () => {
      const ease = 0.2;
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mousePos.current.x}px, ${mousePos.current.y}px, 0)`;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [visible]);

  if (!enabled) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[999999] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
      aria-hidden="true"
    >
      {/* Outer Smooth Trailing Cyber HUD Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -ml-5 -mt-5 pointer-events-none will-change-transform"
      >
        <div
          className={`relative rounded-full transition-all duration-200 flex items-center justify-center ${
            hovered
              ? 'w-14 h-14 -ml-2 -mt-2 border-2 border-sky-400 bg-sky-400/15 shadow-[0_0_25px_rgba(56,189,248,0.5)] rotate-45'
              : isText
              ? 'w-6 h-6 ml-2 mt-2 border border-sky-400/60 bg-transparent'
              : clicked
              ? 'w-8 h-8 ml-1 mt-1 border-2 border-sky-300 scale-90 bg-sky-400/25 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
              : darkMode
              ? 'w-10 h-10 border border-sky-400/50 shadow-[0_0_15px_rgba(56,189,248,0.3)] bg-sky-400/5'
              : 'w-10 h-10 border border-sky-600/60 shadow-[0_0_12px_rgba(2,132,199,0.25)] bg-sky-500/10'
          }`}
        >
          {/* Cyber Reticle Markers on Interactive Hover */}
          {hovered && (
            <>
              <span className="absolute -top-1 w-1.5 h-1.5 bg-sky-400 rounded-full shadow-[0_0_6px_#38bdf8]" />
              <span className="absolute -bottom-1 w-1.5 h-1.5 bg-sky-400 rounded-full shadow-[0_0_6px_#38bdf8]" />
              <span className="absolute -left-1 w-1.5 h-1.5 bg-sky-400 rounded-full shadow-[0_0_6px_#38bdf8]" />
              <span className="absolute -right-1 w-1.5 h-1.5 bg-sky-400 rounded-full shadow-[0_0_6px_#38bdf8]" />
            </>
          )}
        </div>
      </div>

      {/* Central High-Precision Laser Core Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -ml-1 -mt-1 pointer-events-none will-change-transform"
      >
        <div
          className={`rounded-full transition-all duration-150 ${
            hovered
              ? 'w-2.5 h-2.5 -ml-0.25 -mt-0.25 bg-gradient-to-r from-sky-400 to-indigo-500 shadow-[0_0_14px_#38bdf8] scale-125'
              : isText
              ? 'w-1 h-4 -mt-1 rounded-sm bg-sky-400 shadow-[0_0_8px_#38bdf8]'
              : clicked
              ? 'w-3 h-3 -ml-0.5 -mt-0.5 bg-indigo-400 shadow-[0_0_15px_#818cf8] scale-125'
              : darkMode
              ? 'w-2 h-2 bg-sky-400 shadow-[0_0_10px_#38bdf8]'
              : 'w-2 h-2 bg-sky-600 shadow-[0_0_10px_#0284c7]'
          }`}
        />
      </div>
    </div>
  );
}
