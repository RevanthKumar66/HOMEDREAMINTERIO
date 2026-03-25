
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { BrandName } from '@/components/ui/BrandName';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { 
    name: 'Services', 
    href: '/services',
    subLinks: [
      { name: 'Living Room', href: '/services/living-room' },
      { name: 'Bedroom', href: '/services/bedroom' },
      { name: 'Modular Kitchen', href: '/services/kitchen' },
      { name: 'TV Unit', href: '/services/tv-unit' },
      { name: 'Bathroom', href: '/services/bathroom' },
      { name: 'Full Home', href: '/services/full-home' },
    ]
  },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 flex items-center",
        isScrolled ? "luxury-glass h-14 shadow-sm" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo with Typing Animation */}
        <Link href="/">
          <BrandName className={isScrolled ? "text-foreground" : "text-white drop-shadow-lg"} />
        </Link>

        {/* Desktop Header Content (Nav + Actions) */}
        <div className="hidden lg:flex items-center space-x-10">
          {/* Desktop Nav */}
          <nav className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative group py-4"
                onMouseEnter={() => link.subLinks && setServicesOpen(true)}
                onMouseLeave={() => link.subLinks && setServicesOpen(false)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "font-subheading text-[9px] tracking-widest uppercase hover:text-accent-gold transition-colors font-bold relative py-1 flex items-center gap-1",
                    isScrolled ? "text-foreground/70" : "text-white/90 drop-shadow-md"
                  )}
                >
                  {link.name}
                </Link>

                {/* Dropdown Menu */}
                {link.subLinks && (
                  <div className={cn(
                    "absolute top-full left-0 w-48 bg-white border border-border shadow-2xl py-2 flex flex-col transition-all duration-300 origin-top",
                    servicesOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-0 -translate-y-2 pointer-events-none"
                  )}>
                    {link.subLinks.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="px-5 py-2.5 font-subheading text-[8px] uppercase tracking-widest text-foreground/70 hover:text-accent-gold hover:bg-secondary transition-colors font-bold border-l-2 border-transparent hover:border-accent-gold"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            <a href="tel:09032456454" className={cn(
              "flex items-center space-x-2 text-[9px] font-subheading tracking-widest uppercase hover:text-accent-gold transition-colors font-bold",
              isScrolled ? "text-foreground" : "text-white drop-shadow-md"
            )}>
              <Phone className="w-2.5 h-2.5 text-accent-gold" />
              <span>090324 56454</span>
            </a>
            <Button asChild className="gold-bg-gradient text-white rounded-none font-subheading uppercase tracking-widest text-[8px] h-8 px-5 border-none shadow-sm">
              <Link href="/get-quote">Free Quote</Link>
            </Button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "lg:hidden hover:text-accent-gold transition-colors p-2 z-50",
            isScrolled ? "text-foreground" : "text-white drop-shadow-md"
          )}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mobile Dropdown Menu - Small Card Container */}
        {mobileMenuOpen && (
          <div className="absolute top-14 right-6 w-56 bg-white border border-border shadow-xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden rounded-none overflow-hidden z-40 overflow-y-auto max-h-[70vh]">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col border-b border-border/50 last:border-0">
                  <Link
                    href={link.href}
                    onClick={() => !link.subLinks && setMobileMenuOpen(false)}
                    className="px-5 py-3 font-subheading text-[9px] uppercase tracking-widest text-foreground/80 hover:bg-secondary hover:text-accent-gold transition-all font-bold flex items-center justify-between"
                  >
                    {link.name}
                  </Link>
                  {link.subLinks && (
                    <div className="bg-secondary/20 flex flex-col py-1">
                      {link.subLinks.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="px-8 py-2 font-subheading text-[8px] uppercase tracking-widest text-foreground/60 hover:text-accent-gold transition-all font-bold"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="p-5 bg-secondary/30 space-y-3">
                <a href="tel:09032456454" className="flex items-center space-x-2 text-[8px] font-subheading uppercase tracking-widest font-bold">
                  <Phone className="w-2.5 h-2.5 text-accent-gold" />
                  <span>090324 56454</span>
                </a>
                <Button asChild className="w-full gold-bg-gradient text-white rounded-none h-8 font-subheading uppercase tracking-widest text-[8px] border-none">
                  <Link href="/get-quote" onClick={() => setMobileMenuOpen(false)}>Free Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
