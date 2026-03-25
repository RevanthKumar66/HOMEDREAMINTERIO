
import Link from 'next/link';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { BrandName } from '@/components/ui/BrandName';

const specialties = [
  { name: 'Living Room', slug: 'living-room' },
  { name: 'Bedroom', slug: 'bedroom' },
  { name: 'Kitchen', slug: 'kitchen' },
  { name: 'TV Unit', slug: 'tv-unit' },
  { name: 'Bathroom', slug: 'bathroom' },
  { name: 'Full Home', slug: 'full-home' },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand with Typing Animation */}
          <div className="space-y-6">
            <Link href="/">
              <BrandName className="text-xl" />
            </Link>
            <p className="text-foreground/60 text-xs leading-relaxed max-w-xs font-body">
              Hyderabad&apos;s finest premium interior design studio specializing in luxury, 
              budget-friendly residential transformations.
            </p>
            <div className="flex items-center space-x-4">
              {[Facebook, Instagram, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-none border border-border flex items-center justify-center hover:border-accent-gold hover:text-accent-gold transition-all text-foreground/40">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Explore</h4>
            <ul className="space-y-4 text-[11px] font-subheading tracking-widest uppercase text-foreground/60">
              {['Home', 'About', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item} className="hover:text-accent-gold transition-colors">
                  <Link href={`/${item.toLowerCase().replace(' ', '-') === 'home' ? '' : item.toLowerCase().replace(' ', '-')}`}>{item}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Specialties</h4>
            <ul className="space-y-4 text-[11px] font-subheading tracking-widest uppercase text-foreground/60">
              {specialties.map((item) => (
                <li key={item.slug} className="hover:text-accent-gold transition-colors">
                  <Link href={`/services/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="font-subheading text-[10px] tracking-[0.3em] uppercase text-accent-gold font-bold">Contact</h4>
            <ul className="space-y-6 text-[11px] font-body text-foreground/70">
              <li className="flex items-start space-x-4">
                <MapPin className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <span className="leading-relaxed">RS Thirumala Enclave, Nizampet,<br />Hyderabad 500090</span>
              </li>
              <li className="flex items-center space-x-4">
                <Phone className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <a href="tel:09032456454" className="hover:text-accent-gold transition-colors">090324 56454</a>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="w-4 h-4 text-accent-gold flex-shrink-0" />
                <a href="mailto:info@homedreaminterio.com" className="hover:text-accent-gold transition-colors">info@homedreaminterio.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6 text-[9px] font-subheading tracking-[0.2em] uppercase text-foreground/30 font-bold">
          <p>© 2024 HOMEDREAMINTERIO. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-3">
            <p>Developed and Coded by <span className="text-foreground/60 transition-colors hover:text-accent-gold cursor-pointer">Tekloria Solutions</span></p>
            <div className="w-6 h-6 rounded-none overflow-hidden transition-all">
              <img src="/Logo.png" alt="Tekloria Solutions" className="w-full h-full object-contain" />
            </div>
          </div>
          <p>DESIGNED IN HYDERABAD</p>
        </div>
      </div>
      
      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/919032456454" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </footer>
  );
}
