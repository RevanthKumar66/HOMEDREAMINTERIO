"use client";

import React, { useState, useEffect } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const REVIEWS = [
  {
    name: "Priya Sharma",
    location: "Banjara Hills, Hyderabad",
    rating: 5,
    text: "HOMEDREAMINTERIO completely transformed our 3BHK into a luxury haven. The attention to detail is unmatched — every corner feels intentional and beautiful. Highly recommend!",
    project: "Full Home Interior",
    initials: "PS",
  },
  {
    name: "Rajesh Reddy",
    location: "Jubilee Hills, Hyderabad",
    rating: 5,
    text: "We were blown away by the quality and finish. The team listened to every requirement and delivered beyond expectations. Our living room is now the talk of the family!",
    project: "Living Room & Master Bedroom",
    initials: "RR",
  },
  {
    name: "Ananya Krishnan",
    location: "Gachibowli, Hyderabad",
    rating: 5,
    text: "Professional, punctual, and absolutely talented. The modular kitchen and wardrobe work is flawless. Transparent pricing made the whole experience stress-free.",
    project: "Modular Kitchen & Wardrobes",
    initials: "AK",
  },
  {
    name: "Suresh Mehta",
    location: "Kondapur, Hyderabad",
    rating: 5,
    text: "Best interior design studio in Hyderabad, without a doubt. Their premium materials and design sense gave our home a completely new personality. Worth every rupee!",
    project: "Complete Villa Interior",
    initials: "SM",
  },
  {
    name: "Deepika Nair",
    location: "Madhapur, Hyderabad",
    rating: 5,
    text: "Exceptional service from start to finish. The designers understood our vision perfectly. The false ceiling and lighting work added the luxury touch we always wanted.",
    project: "False Ceiling & Lighting",
    initials: "DN",
  },
  {
    name: "Vikram Agarwal",
    location: "Hitech City, Hyderabad",
    rating: 5,
    text: "Outstanding craftsmanship and timely delivery. The team completed our 2BHK interior in just 45 days without compromising on quality. Absolutely love the result!",
    project: "2BHK Full Interior",
    initials: "VA",
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-[#FBBC04] fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  const [ref, isInView] = useInView({ threshold: 0.1, triggerOnce: true });
  
  // Responsive review count
  const [itemsToShow, setItemsToShow] = useState(3);
  
  useEffect(() => {
    const updateItems = () => {
      if (window.innerWidth < 640) setItemsToShow(1);
      else if (window.innerWidth < 1024) setItemsToShow(2);
      else setItemsToShow(3);
    };
    updateItems();
    window.addEventListener('resize', updateItems);
    return () => window.removeEventListener('resize', updateItems);
  }, []);

  const visible = REVIEWS.slice(active, active + itemsToShow);

  const prev = () => setActive((a) => Math.max(0, a - 1));
  const next = () => setActive((a) => Math.min(REVIEWS.length - itemsToShow, a + 1));

  return (
    <section className="py-10 md:py-12 bg-[#FAFAF8] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="space-y-3 animate-in fade-in slide-in-from-left duration-1000">
            <span className="font-subheading text-[8px] tracking-[0.35em] uppercase text-accent-gold font-bold">
              Client Love
            </span>
            <h2 className="font-display text-2xl md:text-3xl text-foreground leading-tight uppercase tracking-widest">
              What Our Clients <br />
              <span className="italic gold-text-gradient">Say About Us</span>
            </h2>
            <div className="w-8 h-px bg-accent-gold" />
          </div>

          {/* Google Rating Badge */}
          <div className="animate-in fade-in slide-in-from-right duration-1000 delay-300 flex items-center gap-4 bg-white border border-border px-5 py-4 shadow-sm rounded-sm self-start md:self-auto">
            {/* Google "G" logo */}
            <svg className="w-9 h-9 flex-shrink-0" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              <path fill="none" d="M0 0h48v48H0z"/>
            </svg>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl text-foreground leading-none">4.9</span>
                <StarRating count={5} />
              </div>
              <div className="font-subheading text-[7px] tracking-[0.15em] uppercase text-foreground/50 font-bold mt-1">
                Google Verified · 120+ Reviews
              </div>
            </div>
          </div>
        </div>

        {/* Review Cards */}
        <div 
          ref={ref as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {visible.map((review, i) => (
            <div
              key={active + i}
              className={cn(
                "bg-white border border-border p-6 flex flex-col gap-4 shadow-sm hover:shadow-md transition-all duration-700 group",
                isInView 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Stars + Google logo */}
              <div className="flex items-center justify-between">
                <StarRating count={review.rating} />
                <svg className="w-5 h-5 opacity-40" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
              </div>

              {/* Quote */}
              <p className="font-body text-[11px] text-foreground/70 leading-relaxed flex-grow">
                "{review.text}"
              </p>

              {/* Divider */}
              <div className="w-full h-px bg-border" />

              {/* Client info */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full gold-bg-gradient flex items-center justify-center flex-shrink-0">
                  <span className="font-subheading text-[9px] font-bold text-white tracking-wider">
                    {review.initials}
                  </span>
                </div>
                <div>
                  <div className="font-subheading text-[9px] font-bold tracking-[0.05em] uppercase text-foreground">
                    {review.name}
                  </div>
                  <div className="font-body text-[10px] text-foreground/50 mt-0.5">
                    {review.location}
                  </div>
                </div>
                <div className="ml-auto">
                  <span className="font-subheading text-[7px] tracking-[0.1em] uppercase text-accent-gold font-bold border border-accent-gold/30 px-2 py-1">
                    {review.project}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation + CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-4">
          {/* Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              disabled={active === 0}
              className="w-9 h-9 border border-accent-gold/40 flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              disabled={active >= REVIEWS.length - 3}
              className="w-9 h-9 border border-accent-gold/40 flex items-center justify-center text-accent-gold hover:bg-accent-gold hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <span className="font-subheading text-[8px] tracking-widest uppercase text-foreground/40 ml-2">
              {active + 1}–{Math.min(active + 3, REVIEWS.length)} of {REVIEWS.length} reviews
            </span>
          </div>

          {/* Google Review CTA */}
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="font-subheading text-[8px] tracking-[0.2em] uppercase text-accent-gold font-bold border-b border-accent-gold/40 hover:border-accent-gold pb-0.5 transition-colors"
          >
            View All Google Reviews →
          </a>
        </div>

      </div>
    </section>
  );
}
