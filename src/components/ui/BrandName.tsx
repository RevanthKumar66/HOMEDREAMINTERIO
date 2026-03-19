
"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface BrandNameProps {
  className?: string;
  subtextClassName?: string;
}

export function BrandName({ className, subtextClassName }: BrandNameProps) {
  const fullText = "HOMEDREAMINTERIO";
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const typeText = useCallback(() => {
    setIsTyping(true);
    setDisplayText("");
    let currentText = "";
    const speed = 100; // ms per character

    fullText.split("").forEach((char, index) => {
      setTimeout(() => {
        currentText += char;
        setDisplayText(currentText);
        if (index === fullText.length - 1) {
          setIsTyping(false);
        }
      }, index * speed);
    });
  }, [fullText]);

  useEffect(() => {
    // Initial type
    typeText();

    // Repeat every 10 seconds
    const interval = setInterval(() => {
      typeText();
    }, 10000);

    return () => clearInterval(interval);
  }, [typeText]);

  return (
    <div className="flex flex-col group cursor-default">
      <span className={cn(
        "font-display text-sm tracking-tight text-foreground transition-colors font-bold uppercase min-h-[1.25rem]",
        className
      )}>
        {displayText}
        {isTyping && <span className="inline-block w-px h-3 bg-accent-gold ml-0.5 animate-pulse" />}
      </span>
      <span className={cn(
        "font-subheading text-[6px] tracking-[0.3em] uppercase text-accent-gold font-bold",
        subtextClassName
      )}>
        We Adopt Your Needs
      </span>
    </div>
  );
}
