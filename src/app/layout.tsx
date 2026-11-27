import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Chatbot } from '@/components/chatbot/Chatbot';
import Link from 'next/link';
import { Trophy } from 'lucide-react';

export const metadata: Metadata = {
  title: 'NovaTech CricketPro',
  description: 'Premium Cricket Tournament Management and Statistics Platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-black text-white">
        <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-black font-bold group-hover:scale-110 transition-transform">N</div>
              <span className="text-xl font-bold font-headline tracking-tighter">NOVATECH <span className="text-primary">PRO</span></span>
            </Link>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-primary transition-colors">HOME</Link>
              <Link href="#teams" className="hover:text-primary transition-colors">TEAMS</Link>
              <Link href="#stats" className="hover:text-primary transition-colors">STATISTICS</Link>
              <Link href="#export" className="hover:text-primary transition-colors">REPORTS</Link>
            </div>
          </div>
        </nav>
        <div className="pt-16">
          {children}
        </div>
        <Toaster />
        <Chatbot />
      </body>
    </html>
  );
}