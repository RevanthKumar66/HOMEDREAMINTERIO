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
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        
        {/* Philosophy Section */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 border border-accent-gold/20 scale-95 group-hover:scale-100 transition-transform duration-1000" />
                <img 
                  src="https://picsum.photos/seed/about-main/800/1000" 
                  alt="About Homedreaminterio" 
                  className="w-full h-auto grayscale-0 brightness-105 transition-all duration-1000"
                />
                <div className="absolute -bottom-8 -right-8 bg-white border border-border p-8 shadow-2xl">
                  <span className="font-display text-5xl gold-text-gradient">4.9</span>
                  <div className="font-subheading text-[9px] tracking-[0.3em] uppercase text-foreground/40 font-bold mt-2">Google Verified</div>
                </div>
              </div>

              <div className="space-y-8 lg:pl-10">
                <div className="space-y-4">
                  <span className="font-subheading text-[9px] tracking-[0.4em] uppercase text-accent-gold font-bold">Philosophy</span>
                  <h2 className="text-4xl md:text-5xl font-display leading-tight text-foreground">
                    Turning Spaces Into <br /><span className="italic gold-text-gradient">Soulful Experiences</span>
                  </h2>
                  <div className="w-16 h-px bg-accent-gold" />
                  <p className="text-foreground/70 text-sm md:text-base font-body leading-relaxed max-w-lg">
                    At HOMEDREAMINTERIO, we believe great interiors are more than
                    beautiful rooms — they are expressions of the people who live in them.
                    We listen first, design second, and deliver with 100% satisfaction.
                  </p>
                </div>

                <ul className="space-y-4 font-subheading text-[10px] tracking-[0.2em] uppercase text-foreground/60">
                  <li className="flex items-center space-x-4">
                    <span className="w-6 h-px bg-accent-gold" />
                    <span>Personalized Consultation</span>
                  </li>
                  <li className="flex items-center space-x-4">
                    <span className="w-6 h-px bg-accent-gold" />
                    <span>Transparent Pricing</span>
                  </li>
                  <li className="flex items-center space-x-4">
                    <span className="w-6 h-px bg-accent-gold" />
                    <span>On-Time Delivery</span>
                  </li>
                </ul>

                <div className="pt-6">
                  <Link href="/about" className="font-accent text-3xl text-accent-gold hover:text-accent-gold-dark transition-colors">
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
          <div className="absolute inset-0 bg-black/5" />
          <div className="container mx-auto px-4 md:px-8 text-center text-white space-y-8 relative z-10">
            <h2 className="text-4xl md:text-6xl font-display">Transform Your Home</h2>
            <p className="font-body text-base md:text-lg max-w-2xl mx-auto opacity-90 leading-relaxed">
              Book a FREE in-home consultation with our senior designers. 
              No obligations, just inspiration for your dream space.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-6">
              <Button asChild className="bg-white text-foreground hover:bg-secondary rounded-none h-14 px-12 font-subheading uppercase tracking-widest text-[10px] border-none shadow-xl">
                <Link href="/get-quote">Free Consultation</Link>
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 rounded-none h-14 px-12 font-subheading uppercase tracking-widest text-[10px] bg-transparent">
                <a href="tel:09032456454">090324 56454</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}