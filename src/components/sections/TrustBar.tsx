
"use client";

import React from 'react';

const trustSignals = [
  "✦ 500+ Happy Families",
  "✦ 4.9 Stars on Google",
  "✦ Budget-Friendly Luxury",
  "✦ 100% Satisfaction Guaranteed",
  "✦ Free Home Consultation",
  "✦ 8+ Years in Hyderabad",
  "✦ Modular Kitchens · Bedrooms · Living Rooms · TV Units"
];

export function TrustBar() {
  return (
    <div className="w-full bg-accent-gold overflow-hidden h-14 flex items-center">
      <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
        {[...trustSignals, ...trustSignals, ...trustSignals].map((signal, idx) => (
          <span 
            key={idx} 
            className="font-subheading text-[13px] tracking-widest uppercase text-background px-8"
          >
            {signal}
          </span>
        ))}
      </div>
    </div>
  );
}
