import { ArrowRight, Zap, Shield } from 'lucide-react';
import Link from 'next/link';

export default function BlueCTA() {
  return (
    <section className="px-6 py-20 bg-white dark:bg-background-dark">
      <div className="max-w-6xl mx-auto bg-slate-900 dark:bg-surface-dark rounded-[40px] p-12 lg:p-24 text-center relative overflow-hidden border border-slate-800 shadow-2xl">
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <Shield className="w-4 h-4" /> Ready to secure your business future?
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
            Take Control of Your Records <br /> 
            with <span className="text-primary">SmartLedger</span>
          </h2>

          <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Join thousands of businesses using our AI-driven protocol to 
            automate audits, verify data, and unlock financing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Link 
              href="/signup"
              className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold transition-all flex items-center justify-center gap-2 group"
            >
              Get Started for Free <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/login"
              className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 px-8 py-4 rounded-full font-bold transition-all"
            >
              Explore Dashboard
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary fill-primary" /> No credit card required
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary fill-primary" /> Setup in 2 minutes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}