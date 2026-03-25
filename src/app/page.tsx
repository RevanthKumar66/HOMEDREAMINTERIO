import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { Services } from '@/components/sections/Services';
import { PortfolioGrid } from '@/components/sections/PortfolioGrid';
import { Testimonials } from '@/components/sections/Testimonials';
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
        <section className="py-10 md:py-12 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-stretch">

              {/* Left Side: Image with stylish corner edges */}
              <div className="relative w-full h-full min-h-[260px] max-h-[360px] group">

                {/* Top-left L-corner accent */}
                <div className="absolute -top-3 -left-3 w-10 h-10 border-t-2 border-l-2 border-accent-gold z-20 pointer-events-none" />
                {/* Bottom-right L-corner accent */}
                <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b-2 border-r-2 border-accent-gold z-20 pointer-events-none" />

                {/* Image */}
                <div className="overflow-hidden w-full h-full">
                  <img
                    src="/Philosophy Section image.png"
                    alt="Interior Design Philosophy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Gold badge */}
                <div className="absolute bottom-5 right-5 bg-white/95 border border-accent-gold/30 px-4 py-3 shadow-md z-20">
                  <span className="font-display text-2xl gold-text-gradient block leading-none">4.9</span>
                  <div className="font-subheading text-[6px] tracking-[0.2em] uppercase text-foreground/50 font-bold mt-1">Google Verified</div>
                </div>
              </div>

              {/* Right Side: Text Content */}
              <div className="flex flex-col justify-center space-y-5 lg:pl-4 py-6">
                <div className="space-y-3">
                  <span className="font-subheading text-[8px] tracking-[0.3em] uppercase text-accent-gold font-bold">Philosophy</span>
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

                <ul className="space-y-3 font-subheading text-[8px] tracking-[0.12em] uppercase text-foreground/70 font-bold">
                  <li className="flex items-center space-x-3">
                    <span className="w-4 h-px bg-accent-gold flex-shrink-0" />
                    <span>Personalized Consultation</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-4 h-px bg-accent-gold flex-shrink-0" />
                    <span>Transparent Pricing Model</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <span className="w-4 h-px bg-accent-gold flex-shrink-0" />
                    <span>Guaranteed Timely Delivery</span>
                  </li>
                </ul>

                <div className="pt-2">
                  <Link href="/about" className="font-accent text-lg text-accent-gold hover:text-accent-gold-dark transition-colors">
                    Our Story
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>


        <Services />
        <PortfolioGrid />

        <Testimonials />

        {/* CTA Banner */}
        <section className="py-12 relative overflow-hidden">
          {/* Background Image */}
          <img
            src="/CTA Section Background image.png"
            alt="CTA Background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Dark gold overlay to keep text readable & on-theme */}
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 gold-bg-gradient opacity-60" />
          <div className="container mx-auto px-6 text-center text-white space-y-6 relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display">Transform Your Home</h2>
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
