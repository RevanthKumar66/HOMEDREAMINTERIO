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
        <section className="pt-40 pb-20 relative overflow-hidden flex flex-col justify-center border-b border-border min-h-[50vh]">
          {/* Background Image Layer */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/hero-home.jpg" 
              alt="Luxury Interior Background" 
              className="w-full h-full object-cover animate-in fade-in duration-1000"
            />
            {/* Premium Dark Overlay */}
            <div className="absolute inset-0 bg-black/40 animate-in fade-in duration-1000" />
            
            {/* Soft Dark Gradient from Bottom */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent animate-in fade-in duration-1000 delay-500" />
          </div>

          <div className="container mx-auto px-6 md:px-12 relative z-10 text-center space-y-4">
            <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold drop-shadow-sm">Our Story</span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-display leading-[1.1] text-white drop-shadow-lg">
              Crafting Excellence <br />
              <span className="italic gold-text-gradient drop-shadow-none">Since 2016</span>
            </h1>
            <p className="max-w-xl mx-auto text-white/90 text-sm font-body leading-relaxed drop-shadow-md">
              From a small studio in Nizampet to transforming over 500+ homes across Hyderabad, 
              our journey is fueled by a passion for accessible luxury.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-12 md:py-24">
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
              {/* Right Side: Styled Image — matches Philosophy section style */}
              <div className="flex justify-center lg:justify-start">
                <div className="relative group w-full">

                  {/* Top-left L-corner accent */}
                  <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-accent-gold z-20 pointer-events-none" />
                  {/* Bottom-right L-corner accent */}
                  <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-accent-gold z-20 pointer-events-none" />

                  {/* Image */}
                  <div className="overflow-hidden w-full">
                    <img
                      src="/Candid Interaction.png"
                      alt="Our Studio"
                      className="w-full h-auto object-fill transition-transform duration-700 group-hover:scale-[1.03] brightness-105"
                    />
                  </div>

                  {/* Years badge */}
                  <div className="absolute -bottom-4 -left-4 bg-accent-gold px-5 py-4 shadow-md z-20">
                    <div className="font-display text-3xl text-white leading-none">08+</div>
                    <div className="font-subheading text-[7px] tracking-[0.2em] uppercase text-white/80 font-bold mt-1">Years of Innovation</div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* Team Section */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center space-y-3 mb-12">
              <span className="font-subheading text-[9px] tracking-[0.35em] uppercase text-accent-gold font-bold">The Creative Minds</span>
              <h2 className="text-2xl md:text-3xl font-display text-foreground">Meet Our Visionaries</h2>
              <div className="w-8 h-px bg-accent-gold mx-auto" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 max-w-4xl mx-auto">
              {[
                { name: "Arjun Reddy",    role: "Lead Designer",        exp: "10 Yrs",  img: "https://randomuser.me/api/portraits/men/32.jpg" },
                { name: "Priya Sharma",   role: "Interior Architect",   exp: "8 Yrs",   img: "https://randomuser.me/api/portraits/women/44.jpg" },
                { name: "Ravi Kumar",     role: "3D Visualizer",        exp: "7 Yrs",   img: "https://randomuser.me/api/portraits/men/45.jpg" },
                { name: "Sneha Nair",     role: "Project Coordinator",  exp: "6 Yrs",   img: "https://randomuser.me/api/portraits/women/68.jpg" },
              ].map((member, i) => (
                <div key={i} className="group text-center space-y-3">
                  {/* Photo */}
                  <div className="relative mx-auto w-full max-w-[160px] aspect-square overflow-hidden border border-accent-gold/20 group-hover:border-accent-gold/60 transition-all duration-500">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Gold overlay on hover */}
                    <div className="absolute inset-0 bg-accent-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    {/* Exp badge */}
                    <div className="absolute top-2 right-2 bg-white/90 px-1.5 py-0.5">
                      <span className="font-subheading text-[6px] tracking-widest uppercase text-accent-gold font-bold">{member.exp}</span>
                    </div>
                  </div>
                  {/* Info */}
                  <div>
                    <h3 className="font-display text-sm text-foreground">{member.name}</h3>
                    <p className="font-subheading text-[7px] tracking-[0.15em] uppercase text-accent-gold font-bold mt-0.5">{member.role}</p>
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