import { ShieldCheck, BarChart3, Smartphone, Banknote } from 'lucide-react';

const featureData = [
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary" />,
    title: "Anti-Theft System",
    desc: "Every item is permanently flagged 'Sold' in the cloud, preventing internal theft and duplicate sales."
  },
  {
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
    title: "Loan-Ready Reports",
    desc: "Real-time P&L statements formatted specifically for bank loan applications and tax filing."
  },
  {
    icon: <Smartphone className="w-8 h-8 text-primary" />,
    title: "Zero Hardware Cost",
    desc: "Transform any smartphone into a professional inventory terminal instantly. No scanners needed."
  },
  {
    icon: <Banknote className="w-8 h-8 text-primary" />,
    title: "Verified Cashflow",
    desc: "Build a verified transaction history that turns 'unbankable' businesses into investment opportunities."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-background-dark/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">Core Platform</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">Built for Enterprise Scale</h3>
          <p className="text-slate-600 dark:text-slate-400 italic">We dont just track stock—we verify authenticity and business value.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureData.map((f, i) => (
            <div key={i} className="bg-white dark:bg-surface-dark p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="mb-6">{f.icon}</div>
              <h4 className="text-xl font-bold mb-3 text-slate-900 dark:text-white">{f.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}