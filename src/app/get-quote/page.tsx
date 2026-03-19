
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
        description: err.message || "Please check your internet connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen bg-background">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-8">
          <div className="max-w-md w-full text-center space-y-6 animate-in fade-in zoom-in duration-500">
            <div className="w-20 h-20 bg-accent-gold rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-10 h-10 text-background" />
            </div>
            <h1 className="text-4xl font-display">Thank You, {formData.name}! 🎉</h1>
            <p className="text-muted-foreground font-body">
              Our expert designers at HOMEDREAMINTERIO are reviewing your project. 
              We will contact you at {formData.areaInHyderabad} within the next 2 hours.
            </p>
            <Button asChild className="gold-bg-gradient text-background rounded-none w-full h-14 border-none">
              <a href="/">Return Home</a>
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
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="mb-12 space-y-4">
            <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">Step {step} of 4</span>
            <div className="w-full h-1 bg-white/5 relative">
              <div 
                className="absolute top-0 left-0 h-full bg-accent-gold transition-all duration-500" 
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
            <h1 className="text-4xl font-display">Let&apos;s Design Your Dream Home</h1>
          </div>

          <div className="bg-secondary/20 p-8 border border-white/5 rounded-none min-h-[400px]">
            {step === 1 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <Label className="text-sm font-subheading tracking-widest uppercase">Project Type</Label>
                  <RadioGroup 
                    value={formData.projectType} 
                    onValueChange={v => setFormData({...formData, projectType: v})}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {['Full Home', 'Single Room', 'Renovation', 'Consultation Only'].map(type => (
                      <div key={type} className="flex items-center space-x-2 border border-white/10 p-4 hover:border-accent-gold/50 transition-colors">
                        <RadioGroupItem value={type} id={type} className="border-accent-gold" />
                        <Label htmlFor={type} className="cursor-pointer font-body">{type}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-subheading tracking-widest uppercase">Approx. Square Footage</Label>
                  <Input 
                    placeholder="e.g. 1500" 
                    value={formData.approxSqft}
                    onChange={e => setFormData({...formData, approxSqft: e.target.value})}
                    className="bg-background border-white/10 h-12 rounded-none font-body"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <Label className="text-sm font-subheading tracking-widest uppercase">Rooms to Design</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {['Living Room', 'Master Bedroom', 'Modular Kitchen', 'TV Unit', 'Pooja Room', 'Guest Room'].map(room => (
                      <div key={room} className="flex items-center space-x-2">
                        <Checkbox 
                          id={room} 
                          checked={formData.roomsToDesign?.includes(room)}
                          onCheckedChange={() => handleRoomToggle(room)}
                          className="rounded-none border-accent-gold"
                        />
                        <Label htmlFor={room} className="font-body">{room}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-subheading tracking-widest uppercase">Current State</Label>
                  <Select value={formData.currentState} onValueChange={v => setFormData({...formData, currentState: v})}>
                    <SelectTrigger className="bg-background border-white/10 h-12 rounded-none font-body">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent className="bg-background border-white/10 rounded-none">
                      <SelectItem value="Bare">Bare Shell</SelectItem>
                      <SelectItem value="Semi-furnished">Semi-furnished</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-4">
                  <Label className="text-sm font-subheading tracking-widest uppercase">Style Preference</Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {['Modern', 'Classic', 'Contemporary', 'Minimal', 'Traditional'].map(style => (
                      <div 
                        key={style}
                        onClick={() => setFormData({...formData, stylePreference: style})}
                        className={cn(
                          "cursor-pointer p-4 border transition-all text-center rounded-none",
                          formData.stylePreference === style ? "border-accent-gold bg-accent-gold/5" : "border-white/10 hover:border-accent-gold/30"
                        )}
                      >
                        <span className="text-xs uppercase tracking-widest font-subheading">{style}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="text-sm font-subheading tracking-widest uppercase">Budget Range</Label>
                  <RadioGroup 
                    value={formData.budgetRange} 
                    onValueChange={v => setFormData({...formData, budgetRange: v})}
                    className="space-y-2"
                  >
                    {['₹2L - ₹5L', '₹5L - ₹10L', '₹10L - ₹20L', '₹20L+'].map(range => (
                      <div key={range} className="flex items-center space-x-2">
                        <RadioGroupItem value={range} id={range} className="border-accent-gold" />
                        <Label htmlFor={range} className="font-body">{range}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-subheading">Full Name</Label>
                    <Input 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="bg-background border-white/10 h-12 rounded-none font-body"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-subheading">Phone Number</Label>
                    <Input 
                      value={formData.phoneNumber} 
                      onChange={e => setFormData({...formData, phoneNumber: e.target.value})}
                      className="bg-background border-white/10 h-12 rounded-none font-body"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-subheading">Email Address</Label>
                    <Input 
                      type="email"
                      value={formData.email} 
                      onChange={e => setFormData({...formData, email: e.target.value})}
                      className="bg-background border-white/10 h-12 rounded-none font-body"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground font-subheading">Area in Hyderabad</Label>
                    <Input 
                      value={formData.areaInHyderabad} 
                      onChange={e => setFormData({...formData, areaInHyderabad: e.target.value})}
                      className="bg-background border-white/10 h-12 rounded-none font-body"
                      placeholder="e.g. Nizampet, Kukatpally"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground font-subheading">Additional Requirements</Label>
                  <Textarea 
                    value={formData.additionalMessage} 
                    onChange={e => setFormData({...formData, additionalMessage: e.target.value})}
                    className="bg-background border-white/10 h-24 rounded-none font-body"
                    placeholder="Tell us more about your dream space..."
                  />
                </div>
              </div>
            )}

            <div className="mt-12 flex items-center justify-between border-t border-white/5 pt-8">
              <Button 
                variant="ghost" 
                onClick={prevStep} 
                disabled={step === 1 || loading}
                className="text-muted-foreground hover:text-accent-gold transition-colors font-subheading uppercase tracking-widest text-xs"
              >
                <ChevronLeft className="mr-2 w-4 h-4" /> Back
              </Button>
              
              {step < 4 ? (
                <Button onClick={nextStep} className="gold-bg-gradient text-background rounded-none px-8 font-subheading tracking-widest uppercase text-xs h-12 border-none">
                  Next Step <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  disabled={loading || !formData.name || !formData.areaInHyderabad || !formData.phoneNumber}
                  className="gold-bg-gradient text-background rounded-none px-12 font-subheading tracking-widest uppercase text-xs h-12 border-none"
                >
                  {loading ? <Loader2 className="animate-spin" /> : "Send My Request"}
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
