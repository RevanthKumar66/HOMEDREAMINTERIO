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
        
        {/* Philosophy Section - Balanced and Minimal */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              {/* Left Side: Controlled Image Size to match text height */}
              <div className="flex justify-center lg:justify-end order-2 lg:order-1">
                <div className="relative w-full max-w-[320px] aspect-[4/5] group">
                  <div className="absolute -inset-2 border border-accent-gold/20 scale-95 group-hover:scale-100 transition-transform duration-1000" />
                  <img 
                    src="https://picsum.photos/seed/philosophy-minimal/800/1000" 
                    alt="Interior Design Philosophy" 
                    className="w-full h-full object-cover brightness-[1.02] transition-all duration-1000"
                    data-ai-hint="minimal interior"
                  />
                  <div className="absolute -bottom-4 -right-4 bg-white border border-border p-3 shadow-lg">
                    <span className="font-display text-2xl gold-text-gradient">4.9</span>
                    <div className="font-subheading text-[6px] tracking-[0.2em] uppercase text-foreground/50 font-bold mt-0.5">Google Verified</div>
                  </div>
                </div>
              </div>

              {/* Right Side: Text Content */}
              <div className="space-y-6 lg:pr-12 order-1 lg:order-2">
                <div className="space-y-3">
                  <span className="font-subheading text-[9px] tracking-[0.3em] uppercase text-accent-gold font-bold">Philosophy</span>
                  <h2 className="text-2xl md:text-3xl font-display leading-tight text-foreground">
                    Turning Spaces Into <br /><span className="italic gold-text-gradient">Soulful Experiences</span>
                  </h2>
                  <div className="w-8 h-px bg-accent-gold" />
                  <p className="text-foreground/70 text-[12px] font-body leading-relaxed max-w-sm">
                    At HOMEDREAMINTERIO, we believe great interiors are more than
                    beautiful rooms — they are expressions of the people who live in them.
                    We listen first, design second, and deliver with absolute precision.
                  </p>
                </div>

                <ul className="space-y-3 font-subheading text-[9px] tracking-[0.15em] uppercase text-foreground/70 font-bold">
                  <li className="flex items-center space-x-3">
                    <span className="w-4 h-px bg-accent-gold" />
                    <span>Personalized Consultation</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-4 h-px bg-accent-gold" />
                    <span>Transparent Pricing Model</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-4 h-px bg-accent-gold" />
                    <span>Guaranteed Timely Delivery</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link href="/about" className="font-accent text-xl text-accent-gold hover:text-accent-gold-dark transition-colors">
                    Our Story
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <PortfolioGrid />

        {/* CTA Banner - Minimalized */}
        <section className="py-20 gold-bg-gradient relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10" />
          <div className="container mx-auto px-6 text-center text-white space-y-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-display">Transform Your Home</h2>
            <p className="font-body text-xs md:text-sm max-w-lg mx-auto opacity-90 leading-relaxed">
              Book a FREE in-home consultation with our senior designers. 
              No obligations, just inspiration for your dream space.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button asChild className="bg-white text-foreground hover:bg-secondary rounded-none h-10 px-8 font-subheading uppercase tracking-widest text-[9px] border-none shadow-md">
                <Link href="/get-quote">Free Consultation</Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-none h-10 px-8 font-subheading uppercase tracking-widest text-[9px] bg-transparent">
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
