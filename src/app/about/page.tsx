
"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TrustBar } from '@/components/sections/TrustBar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Shield, Clock, Heart, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Page Hero */}
        <section className="pt-48 pb-24 relative overflow-hidden bg-[#0A0A08]">
          <div className="container mx-auto px-4 md:px-8 relative z-10 text-center space-y-6">
            <span className="font-subheading text-xs tracking-[0.4em] uppercase text-accent-gold">Our Story</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[1.1]">
              Crafting Excellence <br />
              <span className="italic text-accent-gold-light">Since 2016</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg font-body">
              From a small studio in Nizampet to transforming over 500+ homes across Hyderabad, 
              our journey has been fueled by a single passion: making luxury interiors accessible.
            </p>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
             <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-gold blur-[150px] rounded-full" />
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl md:text-5xl font-display">The HOMEDREAM Promise</h2>
                  <p className="text-muted-foreground font-body leading-relaxed text-lg">
                    We don't just design houses; we build the stage for your life's best moments. 
                    Our "We Adopt Your Needs" philosophy ensures that every drawer, every light fixture, 
                    and every color palette is chosen with your lifestyle in mind.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {[
                    { icon: Shield, title: "Quality Guarantee", desc: "Premium BWP Gurjan Plywood and branded fittings." },
                    { icon: Clock, title: "On-Time Delivery", desc: "Strict adherence to project timelines, always." },
                    { icon: Heart, title: "Client Focused", desc: "100% satisfaction or we make it right." },
                    { icon: Users, title: "Expert Team", desc: "Senior designers with 8+ years experience." },
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                      <div className="w-12 h-12 rounded-full bg-accent-gold/10 flex items-center justify-center mb-4">
                        <item.icon className="w-5 h-5 text-accent-gold" />
                      </div>
                      <h4 className="font-subheading text-sm uppercase tracking-widest text-accent-gold-light">{item.title}</h4>
                      <p className="text-xs text-muted-foreground font-body leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <img 
                  src="https://picsum.photos/seed/about2/1000/1200" 
                  alt="Our Studio" 
                  className="w-full h-auto grayscale transition-all duration-700 group-hover:grayscale-0"
                />
                <div className="absolute -bottom-8 -left-8 bg-accent-gold p-12 text-background hidden md:block">
                  <div className="font-display text-6xl">08+</div>
                  <div className="font-subheading text-[10px] tracking-widest uppercase font-bold">Years of Innovation</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* Team Section Placeholder */}
        <section className="py-24 bg-secondary/20">
          <div className="container mx-auto px-4 md:px-8 text-center space-y-16">
            <div className="space-y-4">
              <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">The Creative Minds</span>
              <h2 className="text-4xl md:text-5xl font-display">Meet Our Visionaries</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="group space-y-6">
                  <div className="aspect-[4/5] relative overflow-hidden">
                    <img 
                      src={`https://picsum.photos/seed/team${i}/800/1000`} 
                      alt="Team Member" 
                      className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-display">Designer {i}</h3>
                    <p className="font-subheading text-[10px] tracking-widest uppercase text-accent-gold">Senior Interior Architect</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-background text-center">
          <div className="container mx-auto px-4 md:px-8 space-y-8">
            <h2 className="text-4xl font-display">Want to join our journey?</h2>
            <Button asChild className="gold-bg-gradient text-background rounded-none h-14 px-12 font-subheading uppercase tracking-widest text-xs border-none">
              <Link href="/contact">Work with us</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
