"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        {/* Page Hero */}
        <section className="pt-40 pb-20 relative overflow-hidden bg-secondary/20 border-b border-border">
          <div className="container mx-auto px-6 md:px-12 relative z-10 text-center space-y-4">
            <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold">Curated Projects</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display leading-[1.1] text-foreground">
              A Gallery of <br />
              <span className="italic gold-text-gradient">Transformations</span>
            </h1>
            <p className="max-w-xl mx-auto text-foreground/70 text-sm font-body leading-relaxed">
              Explore our diverse portfolio of residential interior projects across Hyderabad.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-10 border-b border-border">
           <div className="container mx-auto px-6 md:px-12">
              <div className="flex flex-wrap items-center justify-center gap-6">
                {['All Projects', 'Living Rooms', 'Modular Kitchens', 'Master Bedrooms', 'TV Units', 'Full Homes'].map((cat, i) => (
                  <button 
                    key={i} 
                    className={cn(
                      "font-subheading text-[9px] uppercase tracking-[0.2em] font-bold transition-colors",
                      i === 0 ? "text-accent-gold" : "text-foreground/40 hover:text-foreground"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
           </div>
        </section>

        <PortfolioGrid />

        {/* Video Walkthroughs */}
        <section className="py-24 bg-secondary/20 border-y border-border">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
               <div className="space-y-6">
                 <div className="space-y-3">
                    <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Video Tours</span>
                    <h2 className="text-3xl md:text-4xl font-display text-foreground">Step Inside Our Designs</h2>
                    <p className="text-foreground/70 font-body text-sm leading-relaxed max-w-md">
                      Watch our cinematic home tours to see how we balance flow, 
                      functionality, and finesse in every square foot.
                    </p>
                 </div>
                 <Button asChild variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white rounded-none h-10 px-8 font-subheading uppercase tracking-widest text-[9px]">
                    <a href="https://youtube.com/@homedreaminterio" target="_blank">Watch Tours</a>
                 </Button>
               </div>
               <div className="relative aspect-video bg-white group overflow-hidden border border-border">
                  <img 
                    src="https://picsum.photos/seed/video-thumb/1280/720" 
                    alt="Video Walkthrough" 
                    className="w-full h-full object-cover brightness-105 group-hover:scale-105 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-accent-gold flex items-center justify-center bg-white/40 backdrop-blur-sm group-hover:scale-110 transition-transform shadow-lg">
                       <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-accent-gold border-b-[8px] border-b-transparent ml-1" />
                    </div>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Instagram Feed */}
        <section className="py-24">
          <div className="container mx-auto px-6 text-center space-y-10">
             <div className="space-y-2">
                <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Follow Us</span>
                <h2 className="text-3xl md:text-4xl font-display text-foreground">Latest on Instagram</h2>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="aspect-square relative group overflow-hidden bg-secondary/20">
                    <img 
                      src={`https://picsum.photos/seed/insta${i}/600/600`} 
                      alt="Social Post" 
                      className="object-cover w-full h-full brightness-105 group-hover:scale-110 transition-all duration-700"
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