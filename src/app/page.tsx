import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { Services } from '@/components/sections/Services';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        
        {/* Philosophy Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 border border-accent-gold/10 scale-95 group-hover:scale-100 transition-transform duration-1000" />
                <img 
                  src="https://picsum.photos/seed/about-main/800/1000" 
                  alt="Philosophy" 
                  className="w-full h-auto brightness-105 transition-all duration-1000"
                />
                <div className="absolute -bottom-6 -right-6 bg-white border border-border p-6 shadow-xl">
                  <span className="font-display text-4xl gold-text-gradient">4.9</span>
                  <div className="font-subheading text-[8px] tracking-[0.3em] uppercase text-foreground/50 font-bold mt-1">Google Verified</div>
                </div>
              </div>

              <div className="space-y-6 lg:pl-12">
                <div className="space-y-4">
                  <span className="font-subheading text-[10px] tracking-[0.4em] uppercase text-accent-gold font-bold">Philosophy</span>
                  <h2 className="text-3xl md:text-5xl font-display leading-tight text-foreground">
                    Turning Spaces Into <br /><span className="italic gold-text-gradient">Soulful Experiences</span>
                  </h2>
                  <div className="w-12 h-px bg-accent-gold" />
                  <p className="text-foreground/70 text-sm font-body leading-relaxed max-w-lg">
                    At HOMEDREAMINTERIO, we believe great interiors are more than
                    beautiful rooms — they are expressions of the people who live in them.
                    We listen first, design second, and deliver with absolute precision.
                  </p>
                </div>

                <ul className="space-y-3 font-subheading text-[10px] tracking-[0.2em] uppercase text-foreground/70">
                  <li className="flex items-center space-x-3">
                    <span className="w-5 h-px bg-accent-gold" />
                    <span>Personalized Consultation</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-5 h-px bg-accent-gold" />
                    <span>Transparent Pricing Model</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-5 h-px bg-accent-gold" />
                    <span>Guaranteed Timely Delivery</span>
                  </li>
                </ul>

                <div className="pt-4">
                  <Link href="/about" className="font-accent text-2xl text-accent-gold hover:text-accent-gold-dark transition-colors">
                    Our Story
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <PortfolioGrid />

        {/* CTA Banner */}
        <section className="py-24 gold-bg-gradient relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <div className="container mx-auto px-6 text-center text-white space-y-8 relative z-10">
            <h2 className="text-4xl md:text-5xl font-display">Transform Your Home</h2>
            <p className="font-body text-sm md:text-base max-w-xl mx-auto opacity-90 leading-relaxed">
              Book a FREE in-home consultation with our senior designers. 
              No obligations, just inspiration for your dream space.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Button asChild className="bg-white text-foreground hover:bg-secondary rounded-none h-12 px-10 font-subheading uppercase tracking-widest text-[10px] border-none shadow-lg">
                <Link href="/get-quote">Free Consultation</Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-none h-12 px-10 font-subheading uppercase tracking-widest text-[10px] bg-transparent">
                <a href="tel:09032456454">Call Us Now</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}