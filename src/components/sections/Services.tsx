
"use client";

import React from 'react';
import { Sofa, Bed, ChefHat, Tv, Bath, Home as HomeIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';

const services = [
  {
    slug: "living-room",
    title: "Living Room Design",
    description: "Curated furniture, lighting, and textures that define your unique lifestyle.",
    icon: Sofa,
    price: "From ₹710/sqft"
  },
  {
    slug: "bedroom",
    title: "Bedroom Interiors",
    description: "Luxury wardrobes and ambient lighting for your private sanctuary.",
    icon: Bed,
    price: "Custom Packages"
  },
  {
    slug: "kitchen",
    title: "Modular Kitchen",
    description: "Functional layouts with premium finishes and smart storage solutions.",
    icon: ChefHat,
    price: "BWP Gurjan Plywood"
  },
  {
    slug: "tv-unit",
    title: "TV Unit Design",
    description: "Elegant bespoke units that serve as the focal point of your hall.",
    icon: Tv,
    price: "From ₹710/sqft"
  },
  {
    slug: "bathroom",
    title: "Bathroom Design",
    description: "Modern fixtures, premium tile work, and spa-inspired aesthetics.",
    icon: Bath,
    price: "Turnkey Solutions"
  },
  {
    slug: "full-home",
    title: "Full Home Interiors",
    description: "End-to-end design and flawless execution for your entire residence.",
    icon: HomeIcon,
    price: "Best Price Guarantee"
  }
];

export function Services() {
  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-4">
          <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">Expertise</span>
          <h2 className="text-2xl md:text-3xl font-display text-foreground">Our Design Services</h2>
          <div className="w-10 h-px bg-accent-gold mx-auto" />
          <p className="font-body text-foreground/70 text-xs leading-relaxed">
            Comprehensive interior solutions tailored to your lifestyle and budget, 
            delivering premium quality across Hyderabad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <Card 
              key={idx} 
              className="bg-white border-border rounded-none hover:shadow-md hover:border-accent-gold/20 transition-all group overflow-hidden"
            >
              <CardContent className="p-6 space-y-5">
                <div className="w-8 h-8 rounded-none bg-accent-gold/5 flex items-center justify-center group-hover:bg-accent-gold/10 transition-all duration-500">
                  <service.icon className="w-4 h-4 text-accent-gold" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-headline group-hover:text-accent-gold transition-colors">{service.title}</h3>
                  <p className="text-foreground/60 text-[11px] leading-relaxed">{service.description}</p>
                </div>
                <div className="pt-2 flex flex-col space-y-2">
                  <span className="font-subheading text-[8px] tracking-widest uppercase text-accent-gold font-bold">{service.price}</span>
                  <Link href={`/services/${service.slug}`} className="font-subheading text-[8px] uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors inline-flex items-center group/link">
                    Explore Details
                    <span className="ml-1.5 w-3 h-px bg-foreground/30 group-hover/link:bg-accent-gold group-hover/link:w-6 transition-all" />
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
