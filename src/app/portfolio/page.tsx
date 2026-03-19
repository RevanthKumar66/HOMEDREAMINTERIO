
"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Page Hero */}
        <section className="pt-48 pb-24 relative overflow-hidden bg-[#0A0A08]">
          <div className="container mx-auto px-4 md:px-8 relative z-10 text-center space-y-6">
            <span className="font-subheading text-xs tracking-[0.4em] uppercase text-accent-gold">Curated Projects</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[1.1]">
              A Gallery of <br />
              <span className="italic text-accent-gold-light">Transformations</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg font-body">
              Explore our diverse portfolio of residential and commercial 
              interior projects across Hyderabad.
            </p>
          </div>
        </section>

        {/* Filter Section Placeholder */}
        <section className="py-12 bg-background border-y border-white/5">
           <div className="container mx-auto px-4 md:px-8">
              <div className="flex flex-wrap items-center justify-center gap-8">
                {['All Projects', 'Living Rooms', 'Modular Kitchens', 'Master Bedrooms', 'TV Units', 'Full Homes'].map((cat, i) => (
                  <button 
                    key={i} 
                    className={cn(
                      "font-subheading text-[10px] uppercase tracking-[0.2em] transition-colors",
                      i === 0 ? "text-accent-gold" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
           </div>
        </section>

        <PortfolioGrid />

        {/* Video / Walkthrough Showcase Placeholder */}
        <section className="py-24 bg-[#050504]">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div className="space-y-8">
                 <div className="space-y-4">
                    <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">Video Tours</span>
                    <h2 className="text-4xl font-display">Step Inside Our Designs</h2>
                    <p className="text-muted-foreground font-body leading-relaxed">
                      Pictures can only tell half the story. Watch our cinematic home tours to see 
                      how we balance flow, functionality, and finesse in real-time.
                    </p>
                 </div>
                 <Button asChild variant="outline" className="border-accent-gold text-accent-gold rounded-none h-12 font-subheading uppercase tracking-widest text-xs">
                    <a href="https://youtube.com/@homedreaminterio" target="_blank">Subscribe on YouTube</a>
                 </Button>
               </div>
               <div className="relative aspect-video bg-white/5 group overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/video-thumb/1280/720" 
                    alt="Video Walkthrough" 
                    className="w-full h-full object-cover grayscale opacity-50 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full border border-accent-gold flex items-center justify-center bg-background/50 backdrop-blur-sm group-hover:scale-110 transition-transform">
                       <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-accent-gold border-b-[10px] border-b-transparent ml-1" />
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Instagram Feed / Social Proof Placeholder */}
        <section className="py-24 bg-background overflow-hidden">
          <div className="container mx-auto px-4 md:px-8 text-center space-y-12">
             <div className="space-y-4">
                <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">Follow Us</span>
                <h2 className="text-4xl font-display">Latest from @homedreaminterio</h2>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="aspect-square relative group overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/insta${i}/600/600`} 
                      alt="Instagram Post" 
                      className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                    />
                  </div>
                ))}
             </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { cn } from '@/lib/utils';
