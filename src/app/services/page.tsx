
"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Services } from '@/components/sections/Services';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Page Hero */}
        <section className="pt-48 pb-24 relative overflow-hidden bg-[#0A0A08]">
          <div className="container mx-auto px-4 md:px-8 relative z-10 text-center space-y-6">
            <span className="font-subheading text-xs tracking-[0.4em] uppercase text-accent-gold">Expertise</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[1.1]">
              Bespoke Interior <br />
              <span className="italic text-accent-gold-light">Solutions</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground text-lg font-body">
              From concept to completion, we provide end-to-end design services 
              tailored to your unique style and functional needs.
            </p>
          </div>
        </section>

        <Services />

        {/* Detailed Service List / Process */}
        <section className="py-24 bg-secondary/10">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/process/1000/1200" 
                  alt="Our Process" 
                  className="w-full h-auto grayscale"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-accent-gold/20 scale-110 pointer-events-none" />
              </div>
              <div className="space-y-12">
                <div className="space-y-4">
                  <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">Our Approach</span>
                  <h2 className="text-4xl md:text-5xl font-display">A Meticulous Process</h2>
                </div>
                <div className="space-y-8">
                  {[
                    { step: "01", title: "Free Consultation", desc: "Initial site visit to understand your needs, space, and budget." },
                    { step: "02", title: "Conceptual Design", desc: "3D layouts and mood boards to visualize your dream space." },
                    { step: "03", title: "Material Selection", desc: "Hand-picking textures, fittings, and finishes at our studio." },
                    { step: "04", title: "Flawless Execution", desc: "Turnkey project management with skilled craftsmanship." },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-8 group">
                      <span className="font-display text-4xl text-accent-gold/20 group-hover:text-accent-gold transition-colors">{item.step}</span>
                      <div className="space-y-2">
                        <h4 className="font-display text-2xl">{item.title}</h4>
                        <p className="text-muted-foreground font-body leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing/Packages Table */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-8 space-y-16">
            <div className="text-center space-y-4">
              <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">Value</span>
              <h2 className="text-4xl md:text-5xl font-display">Our Curated Packages</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: "Essential", price: "₹710/sqft", features: ["Living Room Design", "Basic Wardrobes", "Standard TV Unit", "Laminate Finishes"] },
                { name: "Premium", price: "₹1,200/sqft", features: ["Full Home Design", "Modular Kitchen", "False Ceiling", "Veneer & Deco Finishes", "Lighting Plan"], highlight: true },
                { name: "Luxury", price: "Custom Quote", features: ["High-end Automation", "Imported Marble", "Italian Kitchen", "Designer Wall Art", "Landscaping"] },
              ].map((plan, i) => (
                <Card 
                  key={i} 
                  className={cn(
                    "rounded-none border-white/5 bg-secondary/20 flex flex-col h-full",
                    plan.highlight ? "border-accent-gold ring-1 ring-accent-gold" : ""
                  )}
                >
                  <CardHeader className="p-8 text-center space-y-4">
                    <CardTitle className="font-subheading text-xs uppercase tracking-widest text-accent-gold">{plan.name}</CardTitle>
                    <div className="text-4xl font-display">{plan.price}</div>
                  </CardHeader>
                  <CardContent className="p-8 flex-grow space-y-8">
                    <ul className="space-y-4">
                      {plan.features.map((feat, j) => (
                        <li key={j} className="flex items-center space-x-3 text-sm text-muted-foreground font-body">
                          <Check className="w-4 h-4 text-accent-gold" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className={cn(
                      "w-full rounded-none h-12 font-subheading uppercase tracking-widest text-xs border-none",
                      plan.highlight ? "gold-bg-gradient text-background" : "bg-white/5 hover:bg-white/10"
                    )}>
                      <Link href="/get-quote">Get Package Details</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-24 bg-accent-gold text-background text-center">
          <div className="container mx-auto px-4 md:px-8 space-y-8">
            <h2 className="text-4xl md:text-5xl font-display">Don't see what you're looking for?</h2>
            <p className="max-w-xl mx-auto opacity-80 font-body">We provide highly customized solutions for commercial spaces, cafes, and boutique offices too.</p>
            <Button asChild variant="outline" className="border-background text-background hover:bg-background/10 rounded-none h-14 px-12 font-subheading uppercase tracking-widest text-xs">
              <Link href="/contact">Custom Request</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
