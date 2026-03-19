import Link from 'next/link';
import { QrCode } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:bg-primary-hover transition shadow-lg shadow-primary/20">
            <QrCode className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-none">
            Smart<span className="text-primary">Ledger</span>
          </span>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600 dark:text-slate-400 text-sm">
          <Link href="#features" className="hover:text-primary transition">Features</Link>
          <Link href="#" className="hover:text-primary transition">Documentation</Link>
          <Link href="#" className="hover:text-primary transition">Pricing</Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition px-4 py-2">
            Login
          </Link>
          <Link href="/signup" className="bg-primary text-white px-6 py-2.5 rounded-full hover:bg-primary-hover transition text-sm font-bold shadow-lg shadow-primary/25">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}