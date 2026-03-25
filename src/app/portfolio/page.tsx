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
        <section className="pt-40 pb-12 relative overflow-hidden flex flex-col justify-center min-h-[50vh] border-b border-border">
          {/* Background Image Layer */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/Hyderabad Apartment View.png" 
              alt="Hyderabad Apartment View" 
              className="w-full h-full object-cover animate-in fade-in duration-1000"
            />
            {/* Premium Dark Overlay */}
            <div className="absolute inset-0 bg-black/60 animate-in fade-in duration-1000" />
            
            {/* Gold Gradient Tint */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

            {/* Soft Dark Gradient from Bottom */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent animate-in fade-in duration-1000 delay-500" />
          </div>

          <div className="container mx-auto px-6 md:px-12 relative z-10 text-center space-y-4">
            <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold drop-shadow-sm">Curated Projects</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display leading-[1.1] text-white drop-shadow-lg">
              A Gallery of <br />
              <span className="italic gold-text-gradient drop-shadow-none">Transformations</span>
            </h1>
            <p className="max-w-xl mx-auto text-white/90 text-sm font-body leading-relaxed drop-shadow-md">
              Explore our diverse portfolio of residential interior projects across Hyderabad.
            </p>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-6 border-b border-border">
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
        <section className="py-12 bg-secondary/20 border-y border-border">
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
               <div className="relative aspect-video bg-black shadow-2xl overflow-hidden border border-border">
                  <iframe 
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/24gj4KAaaC8" 
                    title="Home Dream Interio Video Tour"
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                  />
               </div>
            </div>
          </div>
        </section>

        {/* Instagram Feed / Latest Gallery */}
        <section className="py-12 overflow-hidden">
          <div className="container mx-auto px-6 text-center space-y-12 mb-10">
             <div className="space-y-2">
                <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Follow Our Journey</span>
                <h2 className="text-3xl md:text-4xl font-display text-foreground uppercase tracking-widest">Latest Transformations</h2>
                <div className="w-12 h-px bg-accent-gold mx-auto mt-4" />
             </div>
          </div>
          
          {/* Auto-scrolling Marquee */}
          <div className="relative flex overflow-hidden group">
            <div className="flex animate-marquee whitespace-nowrap py-4">
              {[
                '/Living Room.jpg', 
                '/Bedroom.jpg', 
                '/Bathroom Design.jpg', 
                '/Full Home Interiors.jpg', 
                '/3d-modern-lighting-lamp-design.jpg', 
                '/Modular Kitchen.jpg', 
                '/TV unit.jpg', 
                '/Hyderabad Apartment View.png',
                '/Candid Interaction.png'
              ].concat([
                '/Living Room.jpg', 
                '/Bedroom.jpg', 
                '/Bathroom Design.jpg', 
                '/Full Home Interiors.jpg', 
                '/3d-modern-lighting-lamp-design.jpg', 
                '/Modular Kitchen.jpg', 
                '/TV unit.jpg', 
                '/Hyderabad Apartment View.png',
                '/Candid Interaction.png'
              ]).map((src, i) => (
                <div key={i} className="flex-none w-[300px] h-[300px] mx-2 relative overflow-hidden bg-secondary/20">
                  <img 
                    src={src} 
                    alt={`Interior Design ${i}`} 
                    className="object-cover w-full h-full brightness-105 hover:scale-110 transition-transform duration-1000 grayscale-[0.3] hover:grayscale-0"
                  />
                  {/* Subtle overaly */}
                  <div className="absolute inset-0 bg-accent-gold/5 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              ))}
            </div>
            
            {/* Smooth mask edges */}
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          </div>

          <style jsx global>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 30s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
        </section>
      </main>
      <Footer />
    </div>
  );
}