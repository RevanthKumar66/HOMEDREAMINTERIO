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
        description: "We've received your inquiry and will respond within 2 hours.",
      });
      setForm({ fullName: '', email: '', phoneNumber: '', area: '', message: '' });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Submission failed. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-40 pb-20 relative overflow-hidden bg-secondary/20 border-b border-border text-center">
          <div className="container mx-auto px-6 space-y-4">
            <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold">Get In Touch</span>
            <h1 className="text-4xl md:text-6xl font-display leading-[1.1] text-foreground">
              Start Your <br />
              <span className="italic gold-text-gradient">Journey With Us</span>
            </h1>
          </div>
        </section>

        <section className="py-24">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Contact Info */}
              <div className="space-y-10">
                <div className="space-y-3">
                  <h2 className="text-3xl font-display text-foreground">Visit Our Studio</h2>
                  <p className="text-foreground/60 font-body text-sm leading-relaxed max-w-sm">
                    Host a consultation at our creative hub in Nizampet to explore finishes in person.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-none border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-[9px] uppercase tracking-widest text-accent-gold font-bold">Our Address</h4>
                      <p className="text-foreground/70 text-xs font-body">RS Thirumala Enclave, Road No. 2, <br />Nizampet, Hyderabad 500090</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-none border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-[9px] uppercase tracking-widest text-accent-gold font-bold">Call Us</h4>
                      <a href="tel:09032456454" className="text-foreground/70 text-xs font-body hover:text-accent-gold transition-colors">090324 56454</a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-none border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-[9px] uppercase tracking-widest text-accent-gold font-bold">Email Us</h4>
                      <a href="mailto:info@homedreaminterio.com" className="text-foreground/70 text-xs font-body hover:text-accent-gold transition-colors">info@homedreaminterio.com</a>
                    </div>
                  </div>
                </div>

                <div className="aspect-video bg-white border border-border relative group overflow-hidden shadow-sm">
                  <img 
                    src="https://picsum.photos/seed/map/800/450" 
                    alt="Map" 
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button variant="outline" className="border-accent-gold text-accent-gold rounded-none font-subheading uppercase tracking-widest text-[9px] h-9 px-6 backdrop-blur-sm bg-white/20">
                      <a href="https://maps.google.com" target="_blank">Get Directions</a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white p-10 border border-border rounded-none shadow-sm space-y-8">
                <div className="space-y-1">
                  <h3 className="text-2xl font-display text-foreground">Send a Message</h3>
                  <p className="text-foreground/40 text-[10px] uppercase tracking-widest font-subheading font-bold">Average response: 2 hours</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold">Full Name</Label>
                        <Input 
                          value={form.fullName}
                          onChange={e => setForm({...form, fullName: e.target.value})}
                          className="bg-secondary/20 border-border rounded-none h-11 text-xs font-body focus:bg-white" 
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold">Phone Number</Label>
                        <Input 
                          value={form.phoneNumber}
                          onChange={e => setForm({...form, phoneNumber: e.target.value})}
                          className="bg-secondary/20 border-border rounded-none h-11 text-xs font-body focus:bg-white" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold">Locality / Area</Label>
                      <Input 
                        placeholder="e.g. Gachibowli, Hyderabad"
                        value={form.area}
                        onChange={e => setForm({...form, area: e.target.value})}
                        className="bg-secondary/20 border-border rounded-none h-11 text-xs font-body focus:bg-white" 
                        required 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold">Message</Label>
                      <Textarea 
                        placeholder="Tell us about your project..."
                        value={form.message}
                        onChange={e => setForm({...form, message: e.target.value})}
                        className="bg-secondary/20 border-border rounded-none h-24 text-xs font-body focus:bg-white" 
                        required 
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full gold-bg-gradient text-white rounded-none h-12 font-subheading uppercase tracking-widest text-[10px] border-none shadow-md"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <>Send Message <Send className="ml-2 w-3 h-3" /></>}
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