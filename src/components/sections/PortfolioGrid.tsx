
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
    <section className="py-16 bg-secondary/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-xl">
            <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold">Curated</span>
            <h2 className="text-3xl md:text-4xl font-display leading-tight">Featured Portfolio</h2>
            <p className="font-body text-muted-foreground text-sm">
              500+ projects across Hyderabad — each one uniquely crafted 
              to match our clients&apos; specific aesthetics.
            </p>
          </div>
          <Button asChild variant="outline" className="border-accent-gold/40 text-accent-gold rounded-none font-subheading uppercase tracking-widest text-[10px] h-9">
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
                  "relative group overflow-hidden bg-background aspect-square",
                  item.size === 'large' ? "md:col-span-2 md:aspect-[16/9]" : ""
                )}
              >
                <Image
                  src={img?.imageUrl || ''}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  data-ai-hint="luxury interior project"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6">
                  <span className="font-subheading text-[8px] tracking-widest uppercase text-accent-gold mb-1 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-headline translate-y-2 group-hover:translate-y-0 transition-all duration-500 delay-75">
                    {item.title}
                  </h3>
                  <Link 
                    href={`/portfolio/${item.id}`} 
                    className="mt-2 text-[9px] font-subheading uppercase tracking-widest text-accent-gold border-b border-accent-gold/30 w-fit opacity-0 group-hover:opacity-100 transition-all duration-700 delay-150"
                  >
                    Details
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
