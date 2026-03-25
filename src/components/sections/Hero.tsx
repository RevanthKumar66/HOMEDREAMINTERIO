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
    <section className="relative min-h-[90vh] w-full overflow-hidden flex flex-col justify-center pt-32 pb-24">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/Home Page hero section image.png"
          alt="Luxury Interior"
          fill
          className="object-cover animate-in fade-in zoom-out-110 duration-1000 fill-mode-both"
          priority
        />
        {/* Dark scrim from left → transparent — makes text readable, image untouched on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent animate-in fade-in duration-1000" />
        {/* Subtle bottom vignette for depth */}
        <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/60 to-transparent animate-in fade-in duration-1000 delay-500" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-2xl space-y-8">
          <div className="flex items-center space-x-3 animate-in fade-in slide-in-from-left-4 duration-1000 drop-shadow-sm">
            <div className="w-8 h-px bg-accent-gold" />
            <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">
              Hyderabad's Premium Interior Studio
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl lg:text-7xl text-white drop-shadow-lg leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Designing Spaces <br />
            <span className="italic gold-text-gradient drop-shadow-none">Where Luxury Meets</span> <br />
            Personal Expression
          </h1>

          <p className="font-body text-xs md:text-sm text-white/90 drop-shadow-md max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 leading-relaxed">
            We blend timeless aesthetics with your vision to create
            interiors that inspire. Over 500+ homes transformed across Hyderabad 
            with a focus on "We Adopt Your Needs".
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-1000">
            <Button asChild className="gold-bg-gradient text-white rounded-none h-11 px-10 font-subheading uppercase tracking-widest text-[9px] hover:shadow-lg transition-all border-none">
              <Link href="/portfolio">Explore Work</Link>
            </Button>
            <Button variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white rounded-none h-11 px-10 font-subheading uppercase tracking-widest text-[9px] transition-all bg-transparent">
              <Link href="/get-quote">Free Quote</Link>
            </Button>
            <button className="flex items-center space-x-3 group font-subheading text-[9px] uppercase tracking-widest text-white hover:text-accent-gold transition-colors ml-2 drop-shadow-md">
              <div className="w-10 h-10 rounded-full border border-accent-gold/40 flex items-center justify-center group-hover:bg-accent-gold/20 transition-all backdrop-blur-sm">
                <Play className="w-3 h-3 text-accent-gold border-none" />
              </div>
              <span className="font-bold">Our Story</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
