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
    <section className="relative min-h-[85vh] w-full overflow-hidden flex flex-col justify-center pt-32 pb-16">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || 'Luxury Interior'}
          fill
          className="object-cover brightness-105"
          priority
          data-ai-hint="luxury light interior design"
        />
        <div className="absolute inset-0 bg-white/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-2xl space-y-6">
          <div className="flex items-center space-x-3 animate-in fade-in slide-in-from-left-4 duration-1000">
            <div className="w-8 h-px bg-accent-gold" />
            <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">
              Hyderabad&apos;s Premium Interior Studio
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Transform Your <br />
            <span className="italic gold-text-gradient">Space Into A</span> <br />
            Dream Home
          </h1>

          <p className="font-accent text-2xl md:text-3xl text-accent-gold-dark animate-in fade-in duration-1000 delay-500">
            ...beautifully crafted, just for you
          </p>

          <p className="font-body text-sm md:text-base text-foreground/70 max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 leading-relaxed">
            We blend timeless aesthetics with your vision to create
            interiors that inspire and reflect who you truly are.
            500+ homes transformed across Hyderabad.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-1000">
            <Button asChild className="gold-bg-gradient text-white rounded-none h-12 px-8 font-subheading uppercase tracking-widest text-[10px] hover:scale-105 transition-transform border-none">
              <Link href="/portfolio">Explore Work</Link>
            </Button>
            <Button variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white rounded-none h-12 px-8 font-subheading uppercase tracking-widest text-[10px] transition-all bg-transparent">
              <Link href="/get-quote">Free Quote</Link>
            </Button>
            <button className="flex items-center space-x-4 group font-subheading text-[9px] uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors ml-4">
              <div className="w-10 h-10 rounded-full border border-accent-gold/40 flex items-center justify-center group-hover:bg-accent-gold/10 transition-all">
                <Play className="w-3 h-3 text-accent-gold fill-accent-gold" />
              </div>
              <span>Our Story</span>
            </button>
          </div>
        </div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute right-12 bottom-0 hidden lg:block w-px h-32 bg-accent-gold/20" />
    </section>
  );
}