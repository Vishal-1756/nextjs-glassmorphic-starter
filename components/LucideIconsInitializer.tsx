'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export const LucideIconsInitializer = () => {
  const pathname = usePathname();

  useEffect(() => {
    // Wait for Lucide script to load, then initialize icons
    function tryInitIcons() {
      if (typeof window !== 'undefined' && (window as any).lucide) {
        (window as any).lucide.createIcons();
      }
    }

    // Try immediately
    tryInitIcons();

    // Also listen for Lucide script load if not present
    let cleanupScript: (() => void) | undefined;
    if (typeof window !== 'undefined' && !(window as any).lucide) {
      const onScriptLoad = () => {
        tryInitIcons();
      };
      const lucideScript = document.querySelector('script[src*="lucide"]');
      if (lucideScript) {
        lucideScript.addEventListener('load', onScriptLoad);
        cleanupScript = () => {
          lucideScript.removeEventListener('load', onScriptLoad);
        };
      }
    }

    // MutationObserver to re-initialize icons if DOM changes (fixes disappearing icons)
    let observer: MutationObserver | undefined;
    if (typeof window !== 'undefined' && (window as any).lucide) {
      observer = new MutationObserver(() => {
        (window as any).lucide.createIcons();
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      if (observer) observer.disconnect();
      if (cleanupScript) cleanupScript();
    };
  }, [pathname]); // Re-run on route change

  return null;
};
