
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
    price: "From ₹710/sqft",
    image: "/Living Room.jpg"
  },
  {
    slug: "bedroom",
    title: "Bedroom Interiors",
    description: "Luxury wardrobes and ambient lighting for your private sanctuary.",
    icon: Bed,
    price: "Custom Packages",
    image: "/Bedroom.jpg"
  },
  {
    slug: "kitchen",
    title: "Modular Kitchen",
    description: "Functional layouts with premium finishes and smart storage solutions.",
    icon: ChefHat,
    price: "BWP Gurjan Plywood",
    image: "/Modular Kitchen.jpg"
  },
  {
    slug: "tv-unit",
    title: "TV Unit Design",
    description: "Elegant bespoke units that serve as the focal point of your hall.",
    icon: Tv,
    price: "From ₹710/sqft",
    image: "/TV unit.jpg"
  },
  {
    slug: "bathroom",
    title: "Bathroom Design",
    description: "Modern fixtures, premium tile work, and spa-inspired aesthetics.",
    icon: Bath,
    price: "Turnkey Solutions",
    image: "/Bathroom Design.jpg"
  },
  {
    slug: "full-home",
    title: "Full Home Interiors",
    description: "End-to-end design and flawless execution for your entire residence.",
    icon: HomeIcon,
    price: "Best Price Guarantee",
    image: "/Full Home Interiors.jpg"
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group relative h-[320px] overflow-hidden rounded-none cursor-pointer bg-black/5"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                />
              </div>

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/10 z-10 transition-opacity duration-700 group-hover:from-black" />

              {/* Card Content Overlay */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6">
                <div className="mb-2 flex flex-col items-start translate-y-3 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]">
                  <div className="w-10 h-10 mb-4 bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 scale-95 group-hover:scale-100 transition-all duration-500">
                    <service.icon className="w-4 h-4 text-accent-gold drop-shadow-md" />
                  </div>
                  <h3 className="text-lg md:text-xl font-display text-white drop-shadow-lg">{service.title}</h3>
                </div>

                {/* Animated Drawer for Details */}
                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]">
                  <div className="overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100">
                    <div className="flex flex-col space-y-3 pt-2">
                      <p className="font-body text-white/80 text-[10px] leading-relaxed drop-shadow-md">
                        {service.description}
                      </p>
                      <div className="flex flex-col space-y-3 pt-5 border-t border-white/20 mt-2">
                        <span className="font-subheading text-[9px] tracking-[0.2em] uppercase text-accent-gold font-bold">{service.price}</span>
                        <Link href={`/services/${service.slug}`} className="font-subheading text-[9px] uppercase tracking-widest text-white hover:text-accent-gold transition-colors inline-flex items-center group/link w-fit">
                          Explore Details
                          <span className="ml-3 w-4 h-px bg-white group-hover/link:bg-accent-gold group-hover/link:w-8 transition-all duration-500" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
