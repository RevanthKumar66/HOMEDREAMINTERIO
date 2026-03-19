
"use client";

import React from 'react';
import { Sofa, Bed, ChefHat, Tv, Bath, Home as HomeIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const services = [
  {
    title: "Living Room Design",
    description: "Curated furniture, lighting, and textures that define your lifestyle.",
    icon: Sofa,
    price: "Starting from ₹710/sqft"
  },
  {
    title: "Bedroom Interiors",
    description: "Luxury wardrobes, headboards, and ambient lighting for your sanctuary.",
    icon: Bed,
    price: "Custom Packages Available"
  },
  {
    title: "Modular Kitchen",
    description: "Highly functional layouts with premium finishes and smart storage.",
    icon: ChefHat,
    price: "BWP Gurjan Plywood Guaranteed"
  },
  {
    title: "TV Unit Design",
    description: "Elegant bespoke units that serve as the focal point of your hall.",
    icon: Tv,
    price: "Starting from ₹710/sqft"
  },
  {
    title: "Bathroom Design",
    description: "Modern fixtures, premium tile work, and spa-like aesthetics.",
    icon: Bath,
    price: "Turnkey Solutions"
  },
  {
    title: "Full Home Interiors",
    description: "End-to-end design and execution for your entire residence.",
    icon: HomeIcon,
    price: "Best Price Guarantee"
  }
];

export function Services() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">What We Create</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display">Our Design Services</h2>
          <p className="font-body text-muted-foreground text-lg">
            Comprehensive interior solutions tailored to your lifestyle and budget, 
            delivering premium quality across Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Card 
              key={idx} 
              className="bg-secondary/30 border-white/5 rounded-none hover:border-accent-gold/40 transition-all group overflow-hidden"
            >
              <CardContent className="p-10 space-y-6">
                <div className="w-16 h-16 rounded-full bg-accent-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <service.icon className="w-8 h-8 text-accent-gold" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-headline group-hover:text-accent-gold transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
                <div className="pt-4 flex flex-col space-y-4">
                  <span className="font-subheading text-[10px] tracking-widest uppercase text-accent-gold/70">{service.price}</span>
                  <Link href="/services" className="font-subheading text-xs uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors inline-flex items-center group/link">
                    Learn More 
                    <span className="ml-2 w-4 h-px bg-foreground group-hover/link:bg-accent-gold group-hover/link:w-8 transition-all" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
