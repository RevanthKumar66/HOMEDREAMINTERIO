"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Services } from '@/components/sections/Services';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        {/* Page Hero */}
        <section className="pt-40 pb-20 relative overflow-hidden bg-secondary/20 border-b border-border">
          <div className="container mx-auto px-6 md:px-12 relative z-10 text-center space-y-4">
            <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold">Expertise</span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display leading-[1.1] text-foreground">
              Bespoke Interior <br />
              <span className="italic gold-text-gradient">Solutions</span>
            </h1>
            <p className="max-w-xl mx-auto text-foreground/70 text-sm font-body leading-relaxed">
              From concept to completion, we provide end-to-end design services 
              tailored to your unique style and functional needs.
            </p>
          </div>
        </section>

        <Services />

        {/* Detailed Process */}
        <section className="py-24">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/process/1000/1200" 
                  alt="Our Process" 
                  className="w-full h-auto brightness-105"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-accent-gold/10 scale-105 pointer-events-none" />
              </div>
              <div className="space-y-10 lg:pl-10">
                <div className="space-y-3">
                  <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Our Approach</span>
                  <h2 className="text-3xl md:text-4xl font-display text-foreground">A Meticulous Process</h2>
                </div>
                <div className="space-y-6">
                  {[
                    { step: "01", title: "Free Consultation", desc: "Initial site visit to understand your needs, space, and budget." },
                    { step: "02", title: "Conceptual Design", desc: "3D layouts and mood boards to visualize your dream space." },
                    { step: "03", title: "Material Selection", desc: "Hand-picking textures and finishes at our studio hub." },
                    { step: "04", title: "Flawless Execution", desc: "Turnkey project management with absolute precision." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6 group">
                      <span className="font-display text-3xl text-accent-gold/20 group-hover:text-accent-gold transition-colors">{item.step}</span>
                      <div className="space-y-1 pt-1">
                        <h4 className="font-display text-xl text-foreground">{item.title}</h4>
                        <p className="text-foreground/60 font-body leading-relaxed text-xs">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing/Packages */}
        <section className="py-24 bg-secondary/30">
          <div className="container mx-auto px-6 md:px-12 space-y-12">
            <div className="text-center space-y-3">
              <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Value</span>
              <h2 className="text-3xl md:text-4xl font-display text-foreground">Our Curated Packages</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Essential", price: "₹710/sqft", features: ["Living Room Design", "Basic Wardrobes", "Standard TV Unit", "Laminate Finishes"] },
                { name: "Premium", price: "₹1,200/sqft", features: ["Full Home Design", "Modular Kitchen", "False Ceiling", "Veneer Finishes", "Lighting Plan"], highlight: true },
                { name: "Luxury", price: "Custom Quote", features: ["High-end Automation", "Imported Marble", "Italian Kitchen", "Designer Wall Art", "Landscaping"] },
              ].map((plan, i) => (
                <Card 
                  key={i} 
                  className={cn(
                    "rounded-none border-border bg-white flex flex-col h-full",
                    plan.highlight ? "ring-1 ring-accent-gold" : ""
                  )}
                >
                  <CardHeader className="p-8 text-center space-y-3">
                    <CardTitle className="font-subheading text-[10px] uppercase tracking-widest text-accent-gold font-bold">{plan.name}</CardTitle>
                    <div className="text-3xl font-display text-foreground">{plan.price}</div>
                  </CardHeader>
                  <CardContent className="p-8 pt-0 flex-grow space-y-8">
                    <ul className="space-y-3">
                      {plan.features.map((feat, j) => (
                        <li key={j} className="flex items-center space-x-3 text-[11px] text-foreground/70 font-body">
                          <Check className="w-3 h-3 text-accent-gold shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className={cn(
                      "w-full rounded-none h-11 font-subheading uppercase tracking-widest text-[9px] border-none shadow-sm",
                      plan.highlight ? "gold-bg-gradient text-white" : "bg-secondary text-foreground hover:bg-secondary/80"
                    )}>
                      <Link href="/get-quote">Get Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}