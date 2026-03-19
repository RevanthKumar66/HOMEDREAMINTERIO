"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden flex flex-col justify-center pt-24 pb-16">
      {/* Background with softer overlay for high contrast text */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || 'Luxury Interior'}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center space-x-3 animate-in fade-in slide-in-from-left-4 duration-1000">
            <div className="w-8 h-px bg-accent-gold" />
            <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">
              Hyderabad's Premium Interior Studio
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl text-foreground leading-[1.15] animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Designing Spaces <br />
            <span className="italic gold-text-gradient">Where Luxury Meets</span> <br />
            Personal Expression
          </h1>

          <p className="font-body text-xs md:text-sm text-foreground/80 max-w-md animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 leading-relaxed">
            We blend timeless aesthetics with your vision to create
            interiors that inspire. Over 500+ homes transformed across Hyderabad 
            with a focus on "We Adopt Your Needs".
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-1000">
            <Button asChild className="gold-bg-gradient text-white rounded-none h-10 px-8 font-subheading uppercase tracking-widest text-[9px] hover:shadow-lg transition-all border-none">
              <Link href="/portfolio">Explore Work</Link>
            </Button>
            <Button variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white rounded-none h-10 px-8 font-subheading uppercase tracking-widest text-[9px] transition-all bg-transparent">
              <Link href="/get-quote">Free Quote</Link>
            </Button>
            <button className="flex items-center space-x-3 group font-subheading text-[9px] uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors ml-2">
              <div className="w-8 h-8 rounded-full border border-accent-gold/40 flex items-center justify-center group-hover:bg-accent-gold/10 transition-all">
                <Play className="w-2.5 h-2.5 text-accent-gold fill-accent-gold" />
              </div>
              <span className="font-bold">Our Story</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
