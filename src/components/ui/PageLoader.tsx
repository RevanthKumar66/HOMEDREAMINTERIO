
"use client";

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function PageLoader() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200); // 1.2s duration for a smooth feel

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none">
      <div className="absolute inset-0 bg-background/40 backdrop-blur-[6px] transition-all duration-500" />
      <div className="relative flex flex-col items-center space-y-4">
        {/* Minimalist circular loader */}
        <div className="w-10 h-10 border-2 border-accent-gold/20 border-t-accent-gold rounded-full animate-spin" />
        <span className="font-subheading text-[8px] tracking-[0.4em] uppercase text-accent-gold font-bold animate-pulse">
          Refining Space
        </span>
      </div>
    </div>
  );
}
