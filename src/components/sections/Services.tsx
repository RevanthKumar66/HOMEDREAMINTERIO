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
    price: "From ₹710/sqft"
  },
  {
    title: "Bedroom Interiors",
    description: "Luxury wardrobes and ambient lighting for your sanctuary.",
    icon: Bed,
    price: "Custom Packages"
  },
  {
    title: "Modular Kitchen",
    description: "Functional layouts with premium finishes and smart storage.",
    icon: ChefHat,
    price: "BWP Gurjan Plywood"
  },
  {
    title: "TV Unit Design",
    description: "Elegant bespoke units that serve as the focal point of your hall.",
    icon: Tv,
    price: "From ₹710/sqft"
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
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">Expertise</span>
          <h2 className="text-3xl md:text-4xl font-display text-foreground">Our Design Services</h2>
          <div className="w-12 h-px bg-accent-gold mx-auto" />
          <p className="font-body text-foreground/60 text-sm leading-relaxed">
            Comprehensive interior solutions tailored to your lifestyle and budget, 
            delivering premium quality across Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <Card 
              key={idx} 
              className="bg-secondary/20 border-border rounded-none hover:shadow-xl hover:border-accent-gold/40 transition-all group overflow-hidden"
            >
              <CardContent className="p-10 space-y-6">
                <div className="w-12 h-12 rounded-none bg-accent-gold/10 flex items-center justify-center group-hover:bg-accent-gold/20 transition-all duration-500">
                  <service.icon className="w-6 h-6 text-accent-gold" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-headline group-hover:text-accent-gold transition-colors">{service.title}</h3>
                  <p className="text-foreground/60 text-xs leading-relaxed">{service.description}</p>
                </div>
                <div className="pt-4 flex flex-col space-y-4">
                  <span className="font-subheading text-[9px] tracking-widest uppercase text-accent-gold font-bold">{service.price}</span>
                  <Link href="/services" className="font-subheading text-[9px] uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors inline-flex items-center group/link">
                    Explore 
                    <span className="ml-3 w-6 h-px bg-foreground/30 group-hover/link:bg-accent-gold group-hover/link:w-10 transition-all" />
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