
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
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Contact', href: '/contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "font-subheading text-[9px] tracking-widest uppercase hover:text-accent-gold transition-colors font-bold relative py-1",
                  isScrolled ? "text-foreground/70" : "text-white/90 drop-shadow-md"
                )}
              >
                {link.name}
              </Link>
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
          <div className="absolute top-14 right-6 w-48 bg-white border border-border shadow-xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden rounded-none overflow-hidden z-40">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-5 py-3 font-subheading text-[9px] uppercase tracking-widest text-foreground/80 hover:bg-secondary hover:text-accent-gold transition-all font-bold border-b border-border/50 last:border-0"
                >
                  {link.name}
                </Link>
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
