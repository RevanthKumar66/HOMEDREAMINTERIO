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
        <section className="pt-32 pb-12 md:pt-40 md:pb-20 relative overflow-hidden flex flex-col justify-center min-h-[40vh] md:min-h-[50vh] border-b border-border">
          {/* Background Image Layer */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/Contact us.jpg" 
              alt="Contact Us" 
              className="w-full h-full object-cover animate-in fade-in duration-1000 scale-105"
            />
            {/* Dark Scrim */}
            <div className="absolute inset-0 bg-black/60 animate-in fade-in duration-1000" />
            
            {/* Gold Gradient Tint */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

            {/* Bottom Vignette */}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent animate-in fade-in duration-1000 delay-500" />
          </div>

          <div className="container mx-auto px-6 relative z-10 text-center space-y-4">
            <span className="animate-in fade-in slide-in-from-bottom duration-1000 delay-200 fill-mode-both font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold drop-shadow-sm">Get In Touch</span>
            <h1 className="animate-in fade-in slide-in-from-bottom duration-1000 delay-300 fill-mode-both text-3xl sm:text-4xl md:text-6xl font-display leading-[1.1] text-white drop-shadow-lg">
              Start Your <br />
              <span className="italic gold-text-gradient drop-shadow-none">Journey With Us</span>
            </h1>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-6 md:px-12 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1.8fr_1fr] gap-8 items-stretch">
              {/* Left Column: Info + Map (65%) */}
              <div className="flex flex-col gap-8 h-full">
                {/* Contact Info Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 bg-white p-6 border border-border shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-none border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-[8px] uppercase tracking-widest text-accent-gold font-bold">Address</h4>
                      <p className="text-foreground/70 text-[10px] font-body">RS Thirumala Enclave, Road No. 2, Nizampet, Hyderabad 500090</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-none border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <Phone className="w-3.5 h-3.5 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-[8px] uppercase tracking-widest text-accent-gold font-bold">Call Us</h4>
                      <a href="tel:09032456454" className="text-foreground/70 text-[10px] font-body hover:text-accent-gold transition-colors">090324 56454</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-none border border-accent-gold/20 flex items-center justify-center shrink-0">
                      <Mail className="w-3.5 h-3.5 text-accent-gold" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-subheading text-[8px] uppercase tracking-widest text-accent-gold font-bold">Email Us</h4>
                      <a href="mailto:info@homedreaminterio.com" className="text-foreground/70 text-[10px] font-body hover:text-accent-gold transition-colors">info@homedreaminterio.com</a>
                    </div>
                  </div>
                </div>

                {/* Expanded Map Card */}
                <div className="flex-grow bg-white border border-border shadow-sm relative overflow-hidden group min-h-[400px]">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.1501!2d78.3792!3d17.5144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8fd2929e0adb%3A0xc0d080e2270529d!2sRS%20Thirumala%20Enclave%2C%20Nizampet%2C%20Hyderabad%2C%20Telangana%20500090!5e0!3m2!1sen!2sin!4v1711310000000!5m2!1sen!2sin"
                    className="w-full h-full border-0 grayscale-[0.1]"
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="absolute top-4 left-4 z-10 pointer-events-none">
                    <div className="bg-white/90 backdrop-blur-sm border border-accent-gold/40 px-3 py-1.5 text-[8px] font-subheading uppercase tracking-[0.2em] font-bold text-accent-gold shadow-sm">
                      Our Nizampet Studio
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form (35%) */}
              <div className="w-full bg-white p-8 border border-border shadow-sm flex flex-col justify-between">
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="text-2xl font-display text-foreground">Send a Message</h3>
                    <p className="text-foreground/40 text-[9px] uppercase tracking-widest font-subheading font-bold">Avg response: 2 hours</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold px-1">Full Name</Label>
                        <Input 
                          value={form.fullName}
                          onChange={e => setForm({...form, fullName: e.target.value})}
                          className="bg-secondary/20 border-border rounded-none h-11 text-xs font-body focus:bg-white" 
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold px-1">Phone Number</Label>
                        <Input 
                          value={form.phoneNumber}
                          onChange={e => setForm({...form, phoneNumber: e.target.value})}
                          className="bg-secondary/20 border-border rounded-none h-11 text-xs font-body focus:bg-white" 
                          required 
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold px-1">Locality / Area</Label>
                      <Input 
                        placeholder="e.g. Gachibowli, Hyderabad"
                        value={form.area}
                        onChange={e => setForm({...form, area: e.target.value})}
                        className="bg-secondary/20 border-border rounded-none h-11 text-xs font-body focus:bg-white" 
                        required 
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-[10px] uppercase tracking-widest text-foreground/50 font-bold px-1">Message</Label>
                      <Textarea 
                        placeholder="Tell us about your project..."
                        value={form.message}
                        onChange={e => setForm({...form, message: e.target.value})}
                        className="bg-secondary/20 border-border rounded-none h-24 text-xs font-body focus:bg-white" 
                        required 
                      />
                    </div>

                    <Button 
                      type="submit" 
                      disabled={loading}
                      className="w-full gold-bg-gradient text-white rounded-none h-12 font-subheading uppercase tracking-widest text-[10px] border-none shadow-md mt-4"
                    >
                      {loading ? <Loader2 className="animate-spin" /> : <>Send Message <Send className="ml-2 w-3 h-3" /></>}
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}