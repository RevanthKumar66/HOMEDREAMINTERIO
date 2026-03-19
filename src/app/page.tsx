
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { Services } from '@/components/sections/Services';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';
import { DesignRecommender } from '@/components/ai/DesignRecommender';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        
        {/* Quick About Snapshot */}
        <section className="py-24 bg-background overflow-hidden">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 border border-accent-gold/20 scale-95 group-hover:scale-100 transition-transform duration-700" />
                <img 
                  src="https://picsum.photos/seed/about/800/1000" 
                  alt="About Homedreaminterio" 
                  className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-10 right-10 bg-accent-gold p-8 text-background shadow-2xl">
                  <span className="font-display text-5xl">4.9</span>
                  <div className="font-subheading text-[10px] tracking-widest uppercase font-bold">Google Rating</div>
                  <div className="flex mt-2">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="font-subheading text-xs tracking-[0.3em] uppercase text-accent-gold">Our Philosophy</span>
                  <h2 className="text-4xl md:text-5xl font-display leading-tight">Turning Spaces Into <br /><span className="italic text-accent-gold-light">Soulful Experiences</span></h2>
                  <p className="text-muted-foreground text-lg font-body leading-relaxed">
                    At HOMEDREAMINTERIO, we believe great interiors are more than
                    beautiful rooms — they are expressions of the people who live in them.
                    With every project, we listen first, design second, and deliver always
                    with 100% client satisfaction.
                  </p>
                </div>

                <ul className="space-y-4 font-subheading text-xs tracking-widest uppercase">
                  <li className="flex items-center space-x-4">
                    <span className="w-6 h-px bg-accent-gold" />
                    <span>Personalized Design Consultation</span>
                  </li>
                  <li className="flex items-center space-x-4">
                    <span className="w-6 h-px bg-accent-gold" />
                    <span>Budget-Transparent Process</span>
                  </li>
                  <li className="flex items-center space-x-4">
                    <span className="w-6 h-px bg-accent-gold" />
                    <span>On-Time Project Delivery</span>
                  </li>
                </ul>

                <div className="pt-6">
                  <Link href="/about" className="font-accent text-3xl text-accent-gold hover:text-accent-gold-light transition-colors">
                    HomeDreamInterio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <PortfolioGrid />
        <DesignRecommender />

        {/* CTA Banner */}
        <section className="py-24 gold-bg-gradient">
          <div className="container mx-auto px-4 md:px-8 text-center text-background space-y-8">
            <h2 className="text-4xl md:text-6xl font-display">Ready to Transform Your Home?</h2>
            <p className="font-body text-lg max-w-2xl mx-auto opacity-80">
              Book a FREE in-home consultation with our senior designers. 
              No obligations, just inspiration for your dream space.
            </p>
            <div className="flex flex-wrap justify-center gap-6 pt-4">
              <Button asChild className="bg-background text-foreground hover:bg-background/90 rounded-none h-14 px-10 font-subheading uppercase tracking-widest text-xs">
                <Link href="/get-quote">Book Free Consultation</Link>
              </Button>
              <Button variant="outline" className="border-background text-background hover:bg-background/10 rounded-none h-14 px-10 font-subheading uppercase tracking-widest text-xs">
                <a href="tel:09032456454">Call: 090324 56454</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
