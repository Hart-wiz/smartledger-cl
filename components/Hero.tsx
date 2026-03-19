import { ArrowRight, QrCode } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden bg-white dark:bg-background-dark">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-50/10 dark:bg-primary/5 -z-10 rounded-l-[200px] hidden lg:block" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-primary/10 text-primary text-sm font-bold border border-blue-200 dark:border-primary/20 uppercase tracking-wider">
            SME Intelligence Platform
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
            Transforming SME <br />
            <span className="text-primary font-extrabold">Financial Intelligence</span>
          </h1>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed">
            The first solution designed specifically to make SMEs <span className="font-bold text-slate-900 dark:text-white italic">bankable</span> through verified data and smart inventory management.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/signup"
              className="bg-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-primary-hover shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2 group"
            >
              Start Free Trial <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/login"
              className="bg-slate-100 dark:bg-surface-dark text-slate-900 dark:text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-200 dark:hover:bg-slate-800 transition-all flex items-center justify-center"
            >
              Login to Portal
            </Link>
          </div>
        </div>
        
        <div className="relative flex justify-center">
          <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full" />
          {/* Virtual Phone Mockup */}
          <div className="relative w-full max-w-[320px] aspect-[9/19] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden flex flex-col pt-12">
            <div className="px-6 space-y-4">
              <div className="h-4 w-24 bg-slate-800 rounded-full" />
              <div className="h-8 w-3/4 bg-slate-800 rounded-lg" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-20 bg-primary/20 rounded-xl" />
                <div className="h-20 bg-slate-800 rounded-xl" />
              </div>
              <div className="h-32 bg-slate-800 rounded-2xl p-4 flex items-center justify-center">
                 <QrCode className="w-12 h-12 text-primary animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}