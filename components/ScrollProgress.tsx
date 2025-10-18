'use client';

import { useEffect } from 'react';

export const ScrollProgress = () => {
  useEffect(() => {
    const updateScrollProgress = () => {
      const bar = document.getElementById('scroll-progress');
      if (!bar) return;
      
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      
      bar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    window.addEventListener('resize', updateScrollProgress);
    
    // Initial update
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', updateScrollProgress);
    };
  }, []);

  return (
    <div
      id="scroll-progress"
      className="pointer-events-none absolute left-0 bottom-0 h-0.5 bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 w-0"
      style={{ transition: 'width 150ms linear' }}
    />
  );
};
