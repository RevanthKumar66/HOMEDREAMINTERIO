
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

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
    <section className="py-24 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4 max-w-2xl">
            <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">Our Work</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display leading-tight">Spaces We&apos;ve <br />Transformed</h2>
            <p className="font-body text-muted-foreground text-lg">
              500+ projects across Hyderabad — each one uniquely crafted 
              to match our clients&apos; specific needs and aesthetics.
            </p>
          </div>
          <Button asChild variant="outline" className="border-accent-gold text-accent-gold rounded-none font-subheading uppercase tracking-widest">
            <Link href="/portfolio">View Full Portfolio</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioItems.map((item, idx) => {
            const img = PlaceHolderImages.find(p => p.id === item.imgId);
            return (
              <div 
                key={item.id} 
                className={cn(
                  "relative group overflow-hidden bg-background aspect-square",
                  item.size === 'large' ? "md:col-span-2 md:aspect-[16/9]" : ""
                )}
              >
                <Image
                  src={img?.imageUrl || ''}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  data-ai-hint="luxury interior project"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="font-subheading text-[10px] tracking-widest uppercase text-accent-gold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-headline translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    {item.title}
                  </h3>
                  <Link 
                    href={`/portfolio/${item.id}`} 
                    className="mt-4 text-xs font-subheading uppercase tracking-widest text-accent-gold border-b border-accent-gold w-fit opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-200"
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

import { cn } from '@/lib/utils';
