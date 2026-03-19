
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
        
        <section className="py-20 bg-background overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative group">
                <div className="absolute -inset-3 border border-accent-gold/10 scale-95 group-hover:scale-100 transition-transform duration-700" />
                <img 
                  src="https://picsum.photos/seed/about-main/800/1000" 
                  alt="About Homedreaminterio" 
                  className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-6 right-6 bg-accent-gold px-6 py-4 text-background shadow-xl">
                  <span className="font-display text-4xl">4.9</span>
                  <div className="font-subheading text-[9px] tracking-widest uppercase font-bold">Google Rating</div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold">Philosophy</span>
                  <h2 className="text-3xl md:text-4xl font-display leading-tight">Turning Spaces Into <br /><span className="italic text-accent-gold-light">Soulful Experiences</span></h2>
                  <p className="text-muted-foreground text-sm font-body leading-relaxed max-w-lg">
                    At HOMEDREAMINTERIO, we believe great interiors are more than
                    beautiful rooms — they are expressions of the people who live in them.
                    We listen first, design second, and deliver with 100% satisfaction.
                  </p>
                </div>

                <ul className="space-y-3 font-subheading text-[10px] tracking-widest uppercase text-accent-gold/80">
                  <li className="flex items-center space-x-3">
                    <span className="w-5 h-px bg-accent-gold/40" />
                    <span>Personalized Consultation</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-5 h-px bg-accent-gold/40" />
                    <span>Transparent Pricing</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-5 h-px bg-accent-gold/40" />
                    <span>On-Time Delivery</span>
                  </li>
                </ul>

                <div className="pt-4">
                  <Link href="/about" className="font-accent text-2xl text-accent-gold hover:text-accent-gold-light transition-colors">
                    Our Story
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <PortfolioGrid />

        <section className="py-20 gold-bg-gradient">
          <div className="container mx-auto px-4 md:px-6 text-center text-background space-y-6">
            <h2 className="text-3xl md:text-5xl font-display">Transform Your Home</h2>
            <p className="font-body text-base max-w-xl mx-auto opacity-90 leading-relaxed">
              Book a FREE in-home consultation with our senior designers. 
              No obligations, just inspiration for your dream space.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <Button asChild className="bg-background text-foreground hover:bg-background/90 rounded-none h-11 px-8 font-subheading uppercase tracking-widest text-[11px] border-none">
                <Link href="/get-quote">Free Consultation</Link>
              </Button>
              <Button variant="outline" className="border-background text-background hover:bg-background/10 rounded-none h-11 px-8 font-subheading uppercase tracking-widest text-[11px]">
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
