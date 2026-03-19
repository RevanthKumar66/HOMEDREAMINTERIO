
"use client";

import React, { useState } from 'react';
import { aiDesignStyleRecommender, AiDesignStyleRecommenderOutput } from '@/ai/flows/ai-design-style-recommender';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, Paintbrush, Palette, Layout } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export function DesignRecommender() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiDesignStyleRecommenderOutput | null>(null);
  const [form, setForm] = useState({
    roomType: '',
    moodPreference: '',
    colorPreference: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const output = await aiDesignStyleRecommender(form);
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-gold/5 blur-[120px] rounded-full" />
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">AI Designer</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display">Visualize Your Style</h2>
              <p className="font-body text-muted-foreground text-lg">
                Not sure what fits your home? Let our AI-powered style recommender 
                analyze your preferences and suggest a tailored interior vision.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 bg-secondary/20 p-8 border border-white/5 rounded-none">
              <div className="space-y-2">
                <label className="text-xs font-subheading tracking-widest uppercase text-muted-foreground">Room Type</label>
                <Input 
                  placeholder="e.g. Living Room, Master Bedroom" 
                  value={form.roomType}
                  onChange={e => setForm({...form, roomType: e.target.value})}
                  className="bg-background border-white/10 rounded-none focus:ring-accent-gold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-subheading tracking-widest uppercase text-muted-foreground">Desired Mood</label>
                <Textarea 
                  placeholder="e.g. Cozy and warm with lots of plants" 
                  value={form.moodPreference}
                  onChange={e => setForm({...form, moodPreference: e.target.value})}
                  className="bg-background border-white/10 rounded-none focus:ring-accent-gold h-24"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-subheading tracking-widest uppercase text-muted-foreground">Color Preference (Optional)</label>
                <Input 
                  placeholder="e.g. Pastels, Dark & Moody, Earthy tones" 
                  value={form.colorPreference}
                  onChange={e => setForm({...form, colorPreference: e.target.value})}
                  className="bg-background border-white/10 rounded-none focus:ring-accent-gold"
                />
              </div>
              <Button 
                type="submit" 
                disabled={loading}
                className="w-full h-14 gold-bg-gradient text-background rounded-none font-subheading uppercase tracking-widest"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Get Style Recommendation <Sparkles className="ml-2 w-4 h-4" /></>}
              </Button>
            </form>
          </div>

          <div className="relative min-h-[500px]">
            {!result && !loading && (
              <div className="absolute inset-0 border-2 border-dashed border-white/5 flex flex-col items-center justify-center text-center p-12 space-y-4">
                <Paintbrush className="w-12 h-12 text-accent-gold/20" />
                <p className="text-muted-foreground font-subheading text-sm uppercase tracking-widest">
                  Your AI-generated mood board will appear here
                </p>
              </div>
            )}

            {loading && (
              <div className="absolute inset-0 bg-secondary/10 flex flex-col items-center justify-center space-y-4">
                <Loader2 className="w-12 h-12 text-accent-gold animate-spin" />
                <p className="font-subheading text-xs tracking-[0.2em] uppercase text-accent-gold">Curating your dream space...</p>
              </div>
            )}

            {result && (
              <Card className="bg-secondary/40 border-accent-gold/30 rounded-none animate-in fade-in zoom-in-95 duration-700 h-full">
                <CardHeader className="border-b border-white/5 p-8">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-accent-gold text-background rounded-none font-subheading uppercase tracking-widest text-[10px]">Recommended Style</Badge>
                  </div>
                  <CardTitle className="font-display text-4xl text-accent-gold">{result.recommendedStyle}</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="space-y-3">
                    <h4 className="flex items-center font-subheading text-xs uppercase tracking-widest text-accent-gold-light">
                      <Layout className="w-4 h-4 mr-2" /> Aesthetic Brief
                    </h4>
                    <p className="text-muted-foreground font-body leading-relaxed">{result.styleDescription}</p>
                  </div>

                  <div className="space-y-4">
                    <h4 className="flex items-center font-subheading text-xs uppercase tracking-widest text-accent-gold-light">
                      <Palette className="w-4 h-4 mr-2" /> Signature Palette
                    </h4>
                    <div className="flex gap-3">
                      {result.colorPalette.map((color, i) => (
                        <div key={i} className="group relative">
                          <div 
                            className="w-12 h-12 rounded-none border border-white/10 shadow-lg" 
                            style={{ backgroundColor: color }} 
                          />
                          <span className="absolute -bottom-6 left-0 text-[8px] font-mono opacity-0 group-hover:opacity-100 transition-opacity uppercase">{color}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="flex items-center font-subheading text-xs uppercase tracking-widest text-accent-gold-light">
                      Key Elements
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {result.keyElements.map((el, i) => (
                        <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-[10px] font-subheading uppercase tracking-wider text-muted-foreground">
                          {el}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/5">
                    <p className="italic text-muted-foreground text-sm font-body">&quot;{result.moodBoardDescription}&quot;</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
