
"use client";

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center">
      {/* Background with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.4}px)` }}
      >
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || 'Luxury Interior'}
          fill
          className="object-cover brightness-[0.4]"
          priority
          data-ai-hint="luxury interior design living room"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-background/80" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-12 hidden lg:block w-px h-32 bg-accent-gold/50 animate-bounce-slow" />
      <div className="absolute top-20 right-20 hidden lg:block pointer-events-none opacity-[0.03] select-none">
        <span className="font-display text-[180px] text-accent-gold uppercase leading-none">
          INTERIOR
        </span>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-4xl space-y-6">
          <div className="flex items-center space-x-4 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="w-8 h-px bg-accent-gold" />
            <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">
              Hyderabad&apos;s Premium Interior Design Studio
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-foreground leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            Transform Your <br />
            <span className="italic">Space Into A</span> <br />
            Dream Home
          </h1>

          <p className="font-accent text-3xl md:text-4xl text-accent-gold-light opacity-90 animate-in fade-in duration-1000 delay-500">
            ...beautifully crafted, just for you
          </p>

          <p className="font-body text-lg text-muted-foreground max-w-xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            We blend timeless aesthetics with your personal vision to create
            interiors that inspire, comfort, and reflect who you truly are.
            Over 500+ homes transformed across Hyderabad.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-1000">
            <Button asChild className="gold-bg-gradient text-background rounded-none h-14 px-10 font-subheading uppercase tracking-widest text-sm hover:scale-105 transition-transform">
              <Link href="/portfolio">Explore Our Work</Link>
            </Button>
            <Button variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold/10 rounded-none h-14 px-10 font-subheading uppercase tracking-widest text-sm transition-all">
              <Link href="/get-quote">Get Free Quote</Link>
            </Button>
            <button className="flex items-center space-x-3 group font-subheading text-xs uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors">
              <div className="w-12 h-12 rounded-full border border-accent-gold flex items-center justify-center group-hover:bg-accent-gold/20 transition-all">
                <Play className="w-4 h-4 text-accent-gold fill-accent-gold" />
              </div>
              <span>Watch Our Story</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 animate-pulse">
        <span className="font-subheading text-[10px] tracking-widest uppercase text-accent-gold">Scroll to discover</span>
        <div className="w-px h-12 bg-gradient-to-b from-accent-gold to-transparent" />
      </div>
    </section>
  );
}
