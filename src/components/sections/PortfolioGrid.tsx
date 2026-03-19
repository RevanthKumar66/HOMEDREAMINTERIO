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
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">Curated</span>
            <h2 className="text-3xl md:text-4xl font-display text-foreground">Featured Portfolio</h2>
            <div className="w-12 h-px bg-accent-gold" />
            <p className="font-body text-foreground/60 text-sm">
              500+ projects across Hyderabad — each one uniquely crafted 
              to match our clients&apos; specific aesthetics.
            </p>
          </div>
          <Button asChild variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white rounded-none font-subheading uppercase tracking-widest text-[9px] h-10 px-8 transition-all">
            <Link href="/portfolio">Full Gallery</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioItems.map((item) => {
            const img = PlaceHolderImages.find(p => p.id === item.imgId);
            return (
              <div 
                key={item.id} 
                className={cn(
                  "relative group overflow-hidden bg-secondary/20 aspect-square",
                  item.size === 'large' ? "md:col-span-2 md:aspect-[16/9]" : ""
                )}
              >
                <Image
                  src={img?.imageUrl || ''}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  data-ai-hint="luxury interior design"
                />
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8">
                  <span className="font-subheading text-[8px] tracking-[0.3em] uppercase text-accent-gold mb-2 translate-y-4 group-hover:translate-y-0 transition-all duration-700">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-display text-white translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-100">
                    {item.title}
                  </h3>
                  <Link 
                    href={`/portfolio/${item.id}`} 
                    className="mt-4 text-[9px] font-subheading uppercase tracking-widest text-accent-gold-light border-b border-accent-gold/40 w-fit opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-200"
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