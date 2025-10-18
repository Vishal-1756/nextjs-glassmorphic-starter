
'use client';
import { useEffect } from 'react';

export function useLucideIcons() {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).lucide) {
      (window as any).lucide.createIcons();
    }
  }); // run after every render
}
