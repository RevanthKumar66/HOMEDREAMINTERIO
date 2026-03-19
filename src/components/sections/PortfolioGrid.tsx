"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const portfolioItems = [
  { id: '1', title: 'Modern Zen Living', category: 'Living Room', size: 'large', imgId: 'portfolio-1' },
  { id: '2', title: 'Royal Master Suite', category: 'Bedroom', size: 'small', imgId: 'portfolio-2' },
  { id: '3', title: 'Chef\'s Paradise', category: 'Kitchen', size: 'small', imgId: 'service-kitchen' },
  { id: '4', title: 'Minimalist TV Lounge', category: 'TV Unit', size: 'small', imgId: 'portfolio-3' },
  { id: '5', title: 'Skyline Penthouse', category: 'Full Home', size: 'large', imgId: 'hero-bg' },
  { id: '6', title: 'Luxury Walk-in', category: 'Bedroom', size: 'small', imgId: 'service-bedroom' },
];

export function PortfolioGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-lg">
            <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">Curated</span>
            <h2 className="text-2xl md:text-3xl font-display text-foreground">Featured Portfolio</h2>
            <div className="w-10 h-px bg-accent-gold" />
            <p className="font-body text-foreground/60 text-xs">
              Over 500+ projects completed across Hyderabad — each one uniquely crafted 
              to match our clients&apos; vision.
            </p>
          </div>
          <Button asChild variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white rounded-none font-subheading uppercase tracking-widest text-[8px] h-8 px-6 transition-all">
            <Link href="/portfolio">Full Gallery</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioItems.map((item) => {
            const img = PlaceHolderImages.find(p => p.id === item.imgId);
            return (
              <div 
                key={item.id} 
                className={cn(
                  "relative group overflow-hidden bg-secondary/40 aspect-square",
                  item.size === 'large' ? "md:col-span-2 md:aspect-[16/9]" : ""
                )}
              >
                <Image
                  src={img?.imageUrl || ''}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-5">
                  <span className="font-subheading text-[7px] tracking-[0.2em] uppercase text-accent-gold mb-1 translate-y-2 group-hover:translate-y-0 transition-all duration-700">
                    {item.category}
                  </span>
                  <h3 className="text-base font-display text-white translate-y-2 group-hover:translate-y-0 transition-all duration-700 delay-100">
                    {item.title}
                  </h3>
                  <Link 
                    href="/portfolio" 
                    className="mt-2 text-[7px] font-subheading uppercase tracking-widest text-accent-gold-light border-b border-accent-gold/30 w-fit opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-200"
                  >
                    View Project
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
