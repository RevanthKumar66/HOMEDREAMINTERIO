
import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { PageLoader } from '@/components/ui/PageLoader';

export const metadata: Metadata = {
  title: 'HOMEDREAMINTERIO | Luxury Interior Designers in Hyderabad',
  description: 'Transform your home with Hyderabad\'s top-rated interior designers. Budget-friendly luxury, 100% satisfaction guaranteed.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Great+Vibes&family=Josefin+Sans:wght@100..700&family=Lato:wght@300;400;700&family=Playfair+Display:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-accent-gold selection:text-white overflow-x-hidden">
        <FirebaseClientProvider>
          <PageLoader />
          {children}
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
