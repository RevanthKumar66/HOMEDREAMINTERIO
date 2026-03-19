"use client";

import React, { useState, use } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Loader2, Send, CheckCircle2, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const SERVICE_DATA: Record<string, any> = {
  "living-room": {
    title: "Living Room Design",
    heroText: "The Heart of Your Home",
    description: "We create living spaces that are both inviting and sophisticated. Our designs focus on comfort, flow, and the perfect balance of textures and lighting.",
    price: "Starting from ₹710/sqft",
    images: [
      { id: "l1", url: "https://picsum.photos/seed/living1/1200/800", hint: "luxury living" },
      { id: "l2", url: "https://picsum.photos/seed/living2/1200/800", hint: "modern lounge" },
      { id: "l3", url: "https://picsum.photos/seed/living3/1200/800", hint: "elegant decor" },
      { id: "l4", url: "https://picsum.photos/seed/living4/1200/800", hint: "minimal sofa" },
      { id: "l5", url: "https://picsum.photos/seed/living5/1200/800", hint: "ambient lighting" },
    ],
    process: [
      { step: "01", title: "Concept Board", desc: "Setting the mood with colors and textures." },
      { step: "02", title: "Space Planning", desc: "Optimizing layout for comfort and flow." },
      { step: "03", title: "Furniture Crafting", desc: "Bespoke pieces tailored to your style." },
      { step: "04", title: "Final Styling", desc: "Adding the finishing touches that matter." },
    ]
  },
  "bedroom": {
    title: "Bedroom Interiors",
    heroText: "Your Private Sanctuary",
    description: "Experience the ultimate in rest and relaxation. Our bedroom designs prioritize tranquility, luxury storage solutions, and personalized aesthetics.",
    price: "Custom Packages Available",
    images: [
      { id: "b1", url: "https://picsum.photos/seed/bed1/1200/800", hint: "cozy bedroom" },
      { id: "b2", url: "https://picsum.photos/seed/bed2/1200/800", hint: "luxury master suite" },
      { id: "b3", url: "https://picsum.photos/seed/bed3/1200/800", hint: "modern wardrobe" },
      { id: "b4", url: "https://picsum.photos/seed/bed4/1200/800", hint: "minimal bed" },
      { id: "b5", url: "https://picsum.photos/seed/bed5/1200/800", hint: "bedroom lighting" },
    ],
    process: [
      { step: "01", title: "Mood Analysis", desc: "Defining your personal relaxation style." },
      { step: "02", title: "Storage Audit", desc: "Planning walk-in closets and smart storage." },
      { step: "03", title: "Lighting Plan", desc: "Creating layers of ambient and task lighting." },
      { step: "04", title: "Upholstery", desc: "Selecting soft finishes for maximum comfort." },
    ]
  },
  "kitchen": {
    title: "Modular Kitchen",
    heroText: "Efficiency Meets Elegance",
    description: "High-performance kitchens designed for modern living. We use premium BWP Gurjan Plywood and branded fittings to ensure durability and style.",
    price: "Guaranteed Quality Fittings",
    images: [
      { id: "k1", url: "https://picsum.photos/seed/kit1/1200/800", hint: "modular kitchen" },
      { id: "k2", url: "https://picsum.photos/seed/kit2/1200/800", hint: "island kitchen" },
      { id: "k3", url: "https://picsum.photos/seed/kit3/1200/800", hint: "modern cabinetry" },
      { id: "k4", url: "https://picsum.photos/seed/kit4/1200/800", hint: "kitchen storage" },
      { id: "k5", url: "https://picsum.photos/seed/kit5/1200/800", hint: "granite countertop" },
    ],
    process: [
      { step: "01", title: "Workflow Mapping", desc: "Designing for the perfect golden triangle." },
      { step: "02", title: "Material Choice", desc: "Selecting heat and moisture-resistant finishes." },
      { step: "03", title: "Smart Storage", desc: "Integrating pull-outs and corner solutions." },
      { step: "04", title: "Installation", desc: "Precision fitting of all modular units." },
    ]
  },
  "tv-unit": {
    title: "TV Unit Design",
    heroText: "A Focal Point of Finesse",
    description: "Bespoke entertainment units that serve as a stunning focal point while managing all your media technology seamlessly.",
    price: "From ₹710/sqft",
    images: [
      { id: "t1", url: "https://picsum.photos/seed/tv1/1200/800", hint: "modern tv unit" },
      { id: "t2", url: "https://picsum.photos/seed/tv2/1200/800", hint: "minimal media wall" },
      { id: "t3", url: "https://picsum.photos/seed/tv3/1200/800", hint: "luxury cabinet" },
      { id: "t4", url: "https://picsum.photos/seed/tv4/1200/800", hint: "backlit panel" },
      { id: "t5", url: "https://picsum.photos/seed/tv5/1200/800", hint: "wooden tv wall" },
    ],
    process: [
      { step: "01", title: "Tech Survey", desc: "Assessing all your media and wiring needs." },
      { step: "02", title: "Panel Design", desc: "Creating visual balance with wall textures." },
      { step: "03", title: "Cable Management", desc: "Ensuring zero visible wires for a clean look." },
      { step: "04", title: "Integration", desc: "Seamless mounting and lighting setup." },
    ]
  },
  "bathroom": {
    title: "Bathroom Design",
    heroText: "Spa-Inspired Serenity",
    description: "Transform your daily routine into a spa-like experience with premium fixtures, elegant tiling, and ambient lighting.",
    price: "Turnkey Installations",
    images: [
      { id: "ba1", url: "https://picsum.photos/seed/bath1/1200/800", hint: "luxury bathroom" },
      { id: "ba2", url: "https://picsum.photos/seed/bath2/1200/800", hint: "spa shower" },
      { id: "ba3", url: "https://picsum.photos/seed/bath3/1200/800", hint: "modern vanity" },
      { id: "ba4", url: "https://picsum.photos/seed/bath4/1200/800", hint: "marble bathroom" },
      { id: "ba5", url: "https://picsum.photos/seed/bath5/1200/800", hint: "ambient bath" },
    ],
    process: [
      { step: "01", title: "Site Inspection", desc: "Checking plumbing and waterproofing states." },
      { step: "02", title: "Fixture Selection", desc: "Choosing high-end sanitary ware." },
      { step: "03", title: "Tiling Layout", desc: "Designing patterns for walls and flooring." },
      { step: "04", title: "Sanitization", desc: "Final check for leaks and airflow." },
    ]
  },
  "full-home": {
    title: "Full Home Interiors",
    heroText: "Complete Transformation",
    description: "End-to-end interior solutions for your entire residence. We manage every detail from flooring to false ceilings and bespoke furniture.",
    price: "Best Price Guarantee",
    images: [
      { id: "f1", url: "https://picsum.photos/seed/full1/1200/800", hint: "luxury penthouse" },
      { id: "f2", url: "https://picsum.photos/seed/full2/1200/800", hint: "modern apartment" },
      { id: "f3", url: "https://picsum.photos/seed/full3/1200/800", hint: "home tour" },
      { id: "f4", url: "https://picsum.photos/seed/full4/1200/800", hint: "minimal villa" },
      { id: "f5", url: "https://picsum.photos/seed/full5/1200/800", hint: "contemporary house" },
    ],
    process: [
      { step: "01", title: "Holistic Design", desc: "Creating a cohesive theme for all rooms." },
      { step: "02", title: "Material Scouting", desc: "Hand-picking all finishes under one roof." },
      { step: "03", title: "Project Oversight", desc: "Dedicated manager for turnkey execution." },
      { step: "04", title: "Grand Handover", desc: "A walk-through of your new dream home." },
    ]
  }
};

export default function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const data = SERVICE_DATA[slug];

  if (!data) return notFound();

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    area: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'contact_submissions'), {
        ...form,
        submissionType: 'ServiceInquiry',
        projectType: data.title,
        submissionDate: serverTimestamp(),
      });
      setSubmitted(true);
      toast({
        title: "Inquiry Sent",
        description: "An expert will contact you regarding " + data.title + " shortly.",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to send inquiry. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        {/* Service Hero */}
        <section className="pt-40 pb-20 bg-secondary/20 border-b border-border">
          <div className="container mx-auto px-6 md:px-12 text-center space-y-4">
            <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold">{data.heroText}</span>
            <h1 className="text-4xl md:text-6xl font-display leading-tight text-foreground">{data.title}</h1>
            <p className="max-w-2xl mx-auto text-foreground/70 text-sm font-body leading-relaxed">{data.description}</p>
            <div className="pt-4">
              <span className="font-subheading text-[11px] uppercase tracking-widest text-accent-gold font-bold bg-white px-6 py-2 border border-accent-gold/20 shadow-sm">{data.price}</span>
            </div>
          </div>
        </section>

        {/* Gallery Carousel Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-12 space-y-2">
              <span className="font-subheading text-[9px] tracking-[0.3em] uppercase text-accent-gold font-bold">Project Showcase</span>
              <h2 className="text-3xl font-display text-foreground">Recent Transformations</h2>
            </div>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full relative"
            >
              <CarouselContent className="-ml-4">
                {data.images.map((img: any) => (
                  <CarouselItem key={img.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <div className="aspect-[3/2] relative overflow-hidden bg-secondary/10 group border border-border">
                      <Image 
                        src={img.url} 
                        alt={img.hint} 
                        fill 
                        className="object-cover brightness-[1.02] group-hover:scale-105 transition-transform duration-1000"
                        data-ai-hint={img.hint}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-4 mt-10">
                <CarouselPrevious className="static translate-y-0 rounded-none border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white" />
                <CarouselNext className="static translate-y-0 rounded-none border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-white" />
              </div>
            </Carousel>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-secondary/10 border-y border-border">
          <div className="container mx-auto px-6 md:px-12">
            <div className="text-center mb-16 space-y-3">
              <span className="font-subheading text-[9px] tracking-[0.3em] uppercase text-accent-gold font-bold">The Roadmap</span>
              <h2 className="text-3xl font-display text-foreground">How We Bring It To Life</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {data.process.map((item: any, i: number) => (
                <div key={i} className="space-y-4 text-center sm:text-left">
                  <div className="font-display text-4xl text-accent-gold/20 font-light">{item.step}</div>
                  <h4 className="font-display text-xl text-foreground">{item.title}</h4>
                  <p className="text-foreground/60 text-xs font-body leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Inquiry Form */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-3xl font-display text-foreground">Enquire for <br /><span className="italic gold-text-gradient">{data.title}</span></h3>
                  <p className="text-foreground/60 text-sm font-body leading-relaxed">
                    Ready to transform your {slug.replace('-', ' ')}? Our senior designers are here to provide a personalized walkthrough and a detailed quote.
                  </p>
                </div>
                <ul className="space-y-4 font-subheading text-[10px] uppercase tracking-widest font-bold text-accent-gold">
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4" /> 100% Custom Layouts</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4" /> BWP Plywood Guarantee</li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4" /> 2-Hour Response Time</li>
                </ul>
              </div>

              <div className="bg-white p-8 border border-border shadow-sm">
                {submitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-12 h-12 bg-accent-gold rounded-full flex items-center justify-center mx-auto">
                      <Send className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-xl font-display">Inquiry Received!</h4>
                    <p className="text-xs text-foreground/50 font-body">We'll get back to you within 2 business hours.</p>
                    <Button variant="outline" onClick={() => setSubmitted(false)} className="rounded-none font-subheading uppercase tracking-widest text-[9px]">Send another</Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <Label className="text-[9px] uppercase tracking-widest text-foreground/50 font-bold">Full Name</Label>
                        <Input value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="rounded-none h-11 text-xs bg-secondary/20 border-border" required />
                      </div>
                      <div className="space-y-1">
                        <Label className="text-[9px] uppercase tracking-widest text-foreground/50 font-bold">Phone</Label>
                        <Input value={form.phoneNumber} onChange={e => setForm({...form, phoneNumber: e.target.value})} className="rounded-none h-11 text-xs bg-secondary/20 border-border" required />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[9px] uppercase tracking-widest text-foreground/50 font-bold">Area in Hyderabad</Label>
                      <Input placeholder="e.g. Nizampet" value={form.area} onChange={e => setForm({...form, area: e.target.value})} className="rounded-none h-11 text-xs bg-secondary/20 border-border" required />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[9px] uppercase tracking-widest text-foreground/50 font-bold">Tell us more</Label>
                      <Textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} className="rounded-none h-20 text-xs bg-secondary/20 border-border" />
                    </div>
                    <Button disabled={loading} type="submit" className="w-full gold-bg-gradient text-white rounded-none h-12 font-subheading uppercase tracking-widest text-[9px] border-none shadow-md">
                      {loading ? <Loader2 className="animate-spin" /> : <>Send Enquiry <ArrowRight className="ml-2 w-3 h-3" /></>}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
