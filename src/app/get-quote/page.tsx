"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle2, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function GetQuotePage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { toast } = useToast();
  const db = useFirestore();

  const [formData, setFormData] = useState({
    projectType: 'Full Home',
    roomsToDesign: [] as string[],
    approxSqft: '',
    currentState: 'Bare',
    stylePreference: 'Modern',
    budgetRange: '',
    name: '',
    areaInHyderabad: '',
    email: '',
    phoneNumber: '',
    additionalMessage: ''
  });

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleRoomToggle = (room: string) => {
    const rooms = [...(formData.roomsToDesign || [])];
    if (rooms.includes(room)) {
      setFormData({ ...formData, roomsToDesign: rooms.filter(r => r !== room) });
    } else {
      setFormData({ ...formData, roomsToDesign: [...rooms, room] });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await addDoc(collection(db, 'contact_submissions'), {
        ...formData,
        submissionType: 'QuoteRequest',
        submissionDate: serverTimestamp(),
      });
      
      setSubmitted(true);
      toast({
        title: "Quote Request Sent!",
        description: "We've received your request. Our designer will contact you within 2 hours.",
      });
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Submission failed",
        description: "Please check your internet connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-8 pt-32">
          <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="w-16 h-16 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-display text-foreground">Thank You, {formData.name}!</h1>
            <p className="text-foreground/60 text-sm font-body">
              Our expert designers are reviewing your project. 
              We will contact you shortly to schedule your free consultation.
            </p>
            <Button asChild className="gold-bg-gradient text-white rounded-none w-full h-12 border-none shadow-md">
              <Link href="/">Return Home</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-6 max-w-2xl">
          <div className="mb-10 space-y-3">
            <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Step {step} of 4</span>
            <div className="w-full h-[1px] bg-border relative">
              <div 
                className="absolute top-0 left-0 h-full bg-accent-gold transition-all duration-500" 
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
            <h1 className="text-3xl font-display text-foreground">Design Your Dream Home</h1>
          </div>

          <div className="bg-white p-8 border border-border rounded-none shadow-sm min-h-[420px] flex flex-col">
            <div className="flex-grow">
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-subheading tracking-widest uppercase font-bold text-foreground/50">Project Type</Label>
                    <RadioGroup 
                      value={formData.projectType} 
                      onValueChange={v => setFormData({...formData, projectType: v})}
                      className="grid grid-cols-1 md:grid-cols-2 gap-3"
                    >
                      {['Full Home', 'Single Room', 'Renovation', 'Consultation Only'].map(type => (
                        <div key={type} className="flex items-center space-x-2 border border-border p-3 hover:border-accent-gold/40 transition-colors">
                          <RadioGroupItem value={type} id={type} />
                          <Label htmlFor={type} className="cursor-pointer text-xs font-body">{type}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[10px] font-subheading tracking-widest uppercase font-bold text-foreground/50">Approx. Square Footage</Label>
                    <Input 
                      placeholder="e.g. 1500" 
                      value={formData.approxSqft}
                      onChange={e => setFormData({...formData, approxSqft: e.target.value})}
                      className="bg-secondary/20 border-border h-11 rounded-none text-xs font-body"
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-subheading tracking-widest uppercase font-bold text-foreground/50">Rooms to Design</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Living Room', 'Master Bedroom', 'Modular Kitchen', 'TV Unit', 'Pooja Room', 'Guest Room'].map(room => (
                        <div key={room} className="flex items-center space-x-2">
                          <Checkbox 
                            id={room} 
                            checked={formData.roomsToDesign?.includes(room)}
                            onCheckedChange={() => handleRoomToggle(room)}
                          />
                          <Label htmlFor={room} className="text-xs font-body">{room}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[10px] font-subheading tracking-widest uppercase font-bold text-foreground/50">Current State</Label>
                    <Select value={formData.currentState} onValueChange={v => setFormData({...formData, currentState: v})}>
                      <SelectTrigger className="bg-secondary/20 border-border h-11 rounded-none text-xs font-body">
                        <SelectValue placeholder="Select state" />
                      </SelectTrigger>
                      <SelectContent className="rounded-none">
                        <SelectItem value="Bare">Bare Shell</SelectItem>
                        <SelectItem value="Semi-furnished">Semi-furnished</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-subheading tracking-widest uppercase font-bold text-foreground/50">Style Preference</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {['Modern', 'Classic', 'Contemporary', 'Minimal', 'Traditional'].map(style => (
                        <div 
                          key={style}
                          onClick={() => setFormData({...formData, stylePreference: style})}
                          className={cn(
                            "cursor-pointer p-3 border transition-all text-center rounded-none",
                            formData.stylePreference === style ? "border-accent-gold bg-accent-gold/5" : "border-border hover:border-accent-gold/20"
                          )}
                        >
                          <span className="text-[9px] uppercase tracking-widest font-bold font-subheading">{style}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[10px] font-subheading tracking-widest uppercase font-bold text-foreground/50">Budget Range</Label>
                    <RadioGroup 
                      value={formData.budgetRange} 
                      onValueChange={v => setFormData({...formData, budgetRange: v})}
                      className="space-y-1"
                    >
                      {['₹2L - ₹5L', '₹5L - ₹10L', '₹10L - ₹20L', '₹20L+'].map(range => (
                        <div key={range} className="flex items-center space-x-2">
                          <RadioGroupItem value={range} id={range} />
                          <Label htmlFor={range} className="text-xs font-body">{range}</Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <Label className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Full Name</Label>
                      <Input 
                        value={formData.name} 
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="bg-secondary/20 border-border h-11 rounded-none text-xs font-body"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Phone Number</Label>
                      <Input 
                        value={formData.phoneNumber} 
                        onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                        className="bg-secondary/20 border-border h-11 rounded-none text-xs font-body"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Locality / Area</Label>
                      <Input 
                        value={formData.areaInHyderabad} 
                        onChange={e => setFormData({...formData, areaInHyderabad: e.target.value})}
                        className="bg-secondary/20 border-border h-11 rounded-none text-xs font-body"
                        placeholder="e.g. Nizampet"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Email Address</Label>
                      <Input 
                        type="email"
                        value={formData.email} 
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="bg-secondary/20 border-border h-11 rounded-none text-xs font-body"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Additional Notes</Label>
                    <Textarea 
                      value={formData.additionalMessage} 
                      onChange={e => setFormData({...formData, additionalMessage: e.target.value})}
                      className="bg-secondary/20 border-border h-20 rounded-none text-xs font-body"
                      placeholder="Any specific requirements?"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-border pt-6">
              <Button 
                variant="ghost" 
                onClick={prevStep} 
                disabled={step === 1 || loading}
                className="text-foreground/40 hover:text-accent-gold transition-colors font-subheading uppercase tracking-widest text-[9px] font-bold"
              >
                <ChevronLeft className="mr-1 w-3 h-3" /> Back
              </Button>
              
              {step < 4 ? (
                <Button onClick={nextStep} className="gold-bg-gradient text-white rounded-none h-11 px-8 font-subheading tracking-widest uppercase text-[9px] border-none shadow-md">
                  Next Step <ChevronRight className="ml-1 w-3 h-3" />
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  disabled={loading || !formData.name || !formData.areaInHyderabad || !formData.phoneNumber}
                  className="gold-bg-gradient text-white rounded-none h-11 px-10 font-subheading tracking-widest uppercase text-[9px] border-none shadow-md"
                >
                  {loading ? <Loader2 className="animate-spin" /> : "Send Request"}
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}