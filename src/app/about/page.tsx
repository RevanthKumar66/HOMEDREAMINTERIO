"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { TrustBar } from '@/components/sections/TrustBar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Shield, Clock, Heart, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        {/* Page Hero */}
        <section className="pt-40 pb-20 relative overflow-hidden bg-secondary/20 border-b border-border">
          <div className="container mx-auto px-6 md:px-12 relative z-10 text-center space-y-4">
            <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold">Our Story</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display leading-[1.1] text-foreground">
              Crafting Excellence <br />
              <span className="italic gold-text-gradient">Since 2016</span>
            </h1>
            <p className="max-w-xl mx-auto text-foreground/70 text-sm font-body leading-relaxed">
              From a small studio in Nizampet to transforming over 500+ homes across Hyderabad, 
              our journey is fueled by a passion for accessible luxury.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-24">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-4xl font-display text-foreground">The HOMEDREAM Promise</h2>
                  <p className="text-foreground/70 font-body leading-relaxed text-sm">
                    We don't just design houses; we build the stage for your life's best moments. 
                    Our "We Adopt Your Needs" philosophy ensures every detail is chosen with your lifestyle in mind.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { icon: Shield, title: "Quality Guarantee", desc: "Premium BWP Gurjan Plywood and branded fittings." },
                    { icon: Clock, title: "On-Time Delivery", desc: "Strict adherence to project timelines, always." },
                    { icon: Heart, title: "Client Focused", desc: "100% satisfaction is our baseline metric." },
                    { icon: Users, title: "Expert Team", desc: "Senior designers with average 8+ years experience." },
                  ].map((item, i) => (
                    <div key={i} className="space-y-3">
                      <div className="w-10 h-10 rounded-none bg-accent-gold/10 flex items-center justify-center">
                        <item.icon className="w-4 h-4 text-accent-gold" />
                      </div>
                      <h4 className="font-subheading text-[10px] uppercase tracking-widest text-accent-gold font-bold">{item.title}</h4>
                      <p className="text-[11px] text-foreground/60 font-body leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative group">
                <img 
                  src="https://picsum.photos/seed/about2/1000/1200" 
                  alt="Our Studio" 
                  className="w-full h-auto transition-all duration-700 brightness-105"
                />
                <div className="absolute -bottom-6 -left-6 bg-accent-gold p-8 text-white hidden md:block">
                  <div className="font-display text-5xl">08+</div>
                  <div className="font-subheading text-[9px] tracking-widest uppercase font-bold">Years of Innovation</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* Team Section */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-6 md:px-12 text-center space-y-16">
            <div className="space-y-3">
              <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">The Creative Minds</span>
              <h2 className="text-3xl md:text-4xl font-display text-foreground">Meet Our Visionaries</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="group space-y-4">
                  <div className="aspect-[4/5] relative overflow-hidden bg-white/40">
                    <img 
                      src={`https://picsum.photos/seed/team${i}/800/1000`} 
                      alt="Team Member" 
                      className="object-cover w-full h-full brightness-105 group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-display text-foreground">Creative Lead {i}</h3>
                    <p className="font-subheading text-[9px] tracking-widest uppercase text-accent-gold font-bold">Senior Interior Architect</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center">
          <div className="container mx-auto px-6 space-y-6">
            <h2 className="text-3xl md:text-4xl font-display text-foreground">Want to join our journey?</h2>
            <Button asChild className="gold-bg-gradient text-white rounded-none h-12 px-10 font-subheading uppercase tracking-widest text-[10px] border-none shadow-lg">
              <Link href="/contact">Work with us</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}