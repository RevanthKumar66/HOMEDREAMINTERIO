
"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { MapPin, Phone, Mail, Clock, Send, Loader2 } from 'lucide-react';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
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
        submissionType: 'GeneralInquiry',
        submissionDate: serverTimestamp(),
      });
      
      toast({
        title: "Message Sent",
        description: "We've received your message and will get back to you shortly.",
      });
      setForm({ fullName: '', email: '', phoneNumber: '', area: '', message: '' });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-48 pb-24 relative overflow-hidden bg-[#0A0A08]">
          <div className="container mx-auto px-4 md:px-8 relative z-10 text-center space-y-6">
            <span className="font-subheading text-xs tracking-[0.4em] uppercase text-accent-gold">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[1.1]">
              Start Your <br />
              <span className="italic text-accent-gold-light">Journey With Us</span>
            </h1>
          </div>
        </section>

        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
              {/* Contact Info */}
              <div className="space-y-12">
                <div className="space-y-4">
                  <h2 className="text-4xl font-display">Visit Our Studio</h2>
                  <p className="text-muted-foreground font-body leading-relaxed max-w-md">
                    We'd love to host you at our creative hub in Nizampet. 
                    Come explore materials, textures, and finished designs in person.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-xs uppercase tracking-widest text-accent-gold-light">Our Address</h4>
                      <p className="text-muted-foreground font-body">RS Thirumala Enclave, Road No. 2, <br />Nizampet, Hyderabad 500090</p>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-xs uppercase tracking-widest text-accent-gold-light">Call Us</h4>
                      <a href="tel:09032456454" className="text-muted-foreground font-body hover:text-accent-gold transition-colors">090324 56454</a>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-xs uppercase tracking-widest text-accent-gold-light">Email Us</h4>
                      <a href="mailto:info@homedreaminterio.com" className="text-muted-foreground font-body hover:text-accent-gold transition-colors">info@homedreaminterio.com</a>
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="w-12 h-12 rounded-full border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-xs uppercase tracking-widest text-accent-gold-light">Studio Hours</h4>
                      <p className="text-muted-foreground font-body">Mon - Sat: 10:00 AM - 08:00 PM <br />Sunday: By Appointment Only</p>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="aspect-video bg-white/5 border border-white/5 relative group overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/map/800/450" 
                    alt="Map" 
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:scale-105 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button variant="outline" className="border-accent-gold text-accent-gold rounded-none font-subheading uppercase tracking-widest text-xs h-10 px-6 backdrop-blur-sm bg-background/20">
                      <a href="https://maps.google.com" target="_blank">Get Directions</a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-secondary/20 p-10 border border-white/5 rounded-none space-y-8">
                <div className="space-y-2">
                  <h3 className="text-3xl font-display">Send a Message</h3>
                  <p className="text-muted-foreground text-sm font-body">Expected response time: Under 2 hours.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-subheading">Full Name</Label>
                        <Input 
                          value={form.fullName}
                          onChange={e => setForm({...form, fullName: e.target.value})}
                          className="bg-background border-white/10 rounded-none h-12 font-body" 
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-subheading">Phone Number</Label>
                        <Input 
                          value={form.phoneNumber}
                          onChange={e => setForm({...form, phoneNumber: e.target.value})}
                          className="bg-background border-white/10 rounded-none h-12 font-body" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-subheading">Email Address</Label>
                      <Input 
                        type="email"
                        value={form.email}
                        onChange={e => setForm({...form, email: e.target.value})}
                        className="bg-background border-white/10 rounded-none h-12 font-body" 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-subheading">Locality / Area</Label>
                      <Input 
                        placeholder="e.g. Gachibowli, Hyderabad"
                        value={form.area}
                        onChange={e => setForm({...form, area: e.target.value})}
                        className="bg-background border-white/10 rounded-none h-12 font-body" 
                        required 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest text-muted-foreground font-subheading">Message</Label>
                      <Textarea 
                        placeholder="Tell us about your project..."
                        value={form.message}
                        onChange={e => setForm({...form, message: e.target.value})}
                        className="bg-background border-white/10 rounded-none h-32 font-body" 
                        required 
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full gold-bg-gradient text-background rounded-none h-14 font-subheading uppercase tracking-widest text-xs border-none"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <>Send Message <Send className="ml-2 w-4 h-4" /></>}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
