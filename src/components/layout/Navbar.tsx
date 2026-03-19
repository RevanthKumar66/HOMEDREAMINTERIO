
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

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
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 h-16 flex items-center",
        isScrolled ? "luxury-glass h-14" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between relative">
        {/* Logo */}
        <Link href="/" className="flex flex-col group">
          <span className="font-display text-lg tracking-tight text-foreground group-hover:text-accent-gold transition-colors">
            HOMEDREAMINTERIO
          </span>
          <span className="font-subheading text-[8px] tracking-[0.3em] uppercase text-accent-gold">
            We Adopt Your Needs
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="font-subheading text-[11px] tracking-widest uppercase hover:text-accent-gold transition-colors relative group py-1"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <a href="tel:09032456454" className="flex items-center space-x-2 text-xs font-subheading hover:text-accent-gold transition-colors">
            <Phone className="w-3.5 h-3.5 text-accent-gold" />
            <span>090324 56454</span>
          </a>
          <Button asChild variant="outline" className="border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-background transition-all rounded-none font-subheading uppercase tracking-widest text-[10px] h-8 px-4">
            <Link href="/get-quote">Get Free Quote</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-foreground hover:text-accent-gold transition-colors z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full right-4 mt-2 w-56 bg-secondary/95 backdrop-blur-md border border-white/10 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden">
            <div className="p-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-subheading text-xs uppercase tracking-widest text-foreground hover:text-accent-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/10 space-y-4">
                <a href="tel:09032456454" className="flex items-center space-x-2 text-xs font-subheading">
                  <Phone className="w-3.5 h-3.5 text-accent-gold" />
                  <span>090324 56454</span>
                </a>
                <Button asChild className="w-full gold-bg-gradient text-background rounded-none h-10 font-subheading uppercase tracking-widest text-[10px]">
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
