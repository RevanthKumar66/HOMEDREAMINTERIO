"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';

const portfolioItems = [
  { id: '1', title: 'Modern Zen Living',     category: 'Living Room',     src: '/Living Room.jpg' },
  { id: '2', title: 'Royal Master Suite',    category: 'Bedroom',         src: '/Bedroom.jpg' },
  { id: '3', title: 'Spa-Style Bathroom',    category: 'Bathroom',        src: '/Bathroom Design.jpg' },
  { id: '4', title: 'Full Home Makeover',    category: 'Full Home',       src: '/Full Home Interiors.jpg' },
  { id: '5', title: 'Artisan Lighting',      category: 'Accent Design',   src: '/3d-modern-lighting-lamp-design.jpg' },
  { id: '6', title: 'Modular Dream Kitchen', category: 'Modular Kitchen', src: '/Modular Kitchen.jpg' },
  { id: '7', title: 'Luxury Villa Interior', category: 'Villa Interior',  src: '/hero-home.jpg' },
  { id: '8', title: 'Statement TV Unit',     category: 'TV Unit',         src: '/TV unit.jpg' },
];

export function PortfolioGrid() {
  const [hovered, setHovered] = useState<string | null>(null);
  const [gridRef, isInView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section className="py-10 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-lg animate-in fade-in slide-in-from-left duration-1000">
            <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">
              Curated
            </span>
            <h2 className="text-2xl md:text-3xl font-display text-foreground">Featured Portfolio</h2>
            <div className="w-10 h-px bg-accent-gold" />
            <p className="font-body text-foreground/60 text-xs text-pretty">
              Over 500+ projects completed across Hyderabad — each one uniquely crafted
              to match our clients&apos; vision.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="animate-in fade-in slide-in-from-right duration-1000 border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white rounded-none font-subheading uppercase tracking-widest text-[8px] h-8 px-6 transition-all"
          >
            <Link href="/portfolio">Full Gallery</Link>
          </Button>
        </div>

        {/* Uniform Grid with scroll animation */}
        <div 
          ref={gridRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
        >
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                "relative group overflow-hidden aspect-square cursor-pointer transition-all duration-700",
                isInView 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-12"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Always-visible category pill at top */}
              <div className="absolute top-3 left-3 z-10">
                <span className="font-subheading text-[7px] tracking-[0.15em] uppercase bg-white/90 text-accent-gold font-bold px-2 py-1 shadow-sm">
                  {item.category}
                </span>
              </div>

              {/* Gold corner accent — top right */}
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-accent-gold z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              {/* Gold corner accent — bottom left */}
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-accent-gold z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4">
                <h3 className="font-display text-sm text-white translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  {item.title}
                </h3>
                <Link
                  href="/portfolio"
                  className="mt-1.5 w-fit font-subheading text-[7px] uppercase tracking-widest text-accent-gold border-b border-accent-gold/50 pb-px opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 delay-100"
                >
                  View Project →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-8 flex items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-500 fill-mode-both">
          <div className="h-px bg-border flex-1" />
          <Link
            href="/portfolio"
            className="font-subheading text-[8px] tracking-[0.25em] uppercase text-foreground/50 hover:text-accent-gold transition-colors whitespace-nowrap px-4"
          >
            View All 500+ Projects
          </Link>
          <div className="h-px bg-border flex-1" />
        </div>

      </div>
    </section>
  );
}
