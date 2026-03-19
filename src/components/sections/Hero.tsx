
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
    <section className="relative min-h-[90vh] w-full overflow-hidden flex flex-col justify-center pt-20">
      {/* Background with Parallax */}
      <div 
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <Image
          src={heroImg?.imageUrl || ''}
          alt={heroImg?.description || 'Luxury Interior'}
          fill
          className="object-cover brightness-[0.4]"
          priority
          data-ai-hint="luxury interior design living room"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-background/90" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-24 left-12 hidden lg:block w-px h-24 bg-accent-gold/30" />
      
      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl space-y-5">
          <div className="flex items-center space-x-3 animate-in fade-in slide-in-from-left-4 duration-700">
            <div className="w-6 h-px bg-accent-gold" />
            <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold">
              Hyderabad&apos;s Premium Interior Studio
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.2] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
            Transform Your <br />
            <span className="italic">Space Into A</span> <br />
            Dream Home
          </h1>

          <p className="font-accent text-2xl md:text-3xl text-accent-gold-light opacity-90 animate-in fade-in duration-1000 delay-500">
            ...beautifully crafted, just for you
          </p>

          <p className="font-body text-base text-muted-foreground max-w-lg animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700 leading-relaxed">
            We blend timeless aesthetics with your vision to create
            interiors that inspire and reflect who you truly are.
            500+ homes transformed across Hyderabad.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-6 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-1000">
            <Button asChild className="gold-bg-gradient text-background rounded-none h-11 px-8 font-subheading uppercase tracking-widest text-[11px] hover:scale-105 transition-transform">
              <Link href="/portfolio">Explore Work</Link>
            </Button>
            <Button variant="outline" className="border-accent-gold/50 text-accent-gold hover:bg-accent-gold/10 rounded-none h-11 px-8 font-subheading uppercase tracking-widest text-[11px] transition-all">
              <Link href="/get-quote">Free Quote</Link>
            </Button>
            <button className="flex items-center space-x-3 group font-subheading text-[10px] uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors ml-2">
              <div className="w-10 h-10 rounded-full border border-accent-gold/30 flex items-center justify-center group-hover:bg-accent-gold/20 transition-all">
                <Play className="w-3.5 h-3.5 text-accent-gold fill-accent-gold" />
              </div>
              <span>Our Story</span>
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1.5 opacity-40">
        <span className="font-subheading text-[8px] tracking-widest uppercase text-accent-gold">Discover</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent-gold to-transparent" />
      </div>
    </section>
  );
}
