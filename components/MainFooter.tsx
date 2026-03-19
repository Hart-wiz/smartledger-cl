import Link from 'next/link';
import { QrCode } from 'lucide-react';

export default function MainFooter() {
  const links = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'Security', href: '#' },
      { name: 'Business API', href: '#' },
    ],
    Resources: [
      { name: 'Documentation', href: '#' },
      { name: 'Help Center', href: '#' },
      { name: 'Community', href: '#' },
    ],
    Company: [
      { name: 'About Us', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Blog', href: '#' },
    ]
  };

  return (
    <footer className="bg-white dark:bg-background-dark pt-24 pb-12 px-6 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
           <Link href="/" className="flex items-center gap-3 mb-6 group">
            <div className="bg-primary p-2 rounded-lg group-hover:bg-primary-hover transition shadow-lg shadow-primary/20">
              <QrCode className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold dark:text-white">Smart<span className="text-primary">Ledger</span></span>
          </Link>
          <p className="text-slate-500 dark:text-slate-400 max-w-sm">Empowering financial transparency and SME bankability through automated auditing and smart inventory verified on the cloud.</p>
        </div>

        {Object.entries(links).map(([title, items]) => (
          <div key={title} className="md:col-span-2">
            <h5 className="font-bold mb-6 dark:text-white uppercase text-xs tracking-wider">{title}</h5>
            <ul className="space-y-4 text-slate-500 dark:text-slate-400">
              {items.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-primary transition text-sm">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-slate-400 text-xs">© 2026 SmartLedger. All rights reserved.</p>
        <div className="flex gap-6 text-slate-400 text-xs">
          <Link href="#" className="hover:text-primary transition">Privacy Policy</Link>
          <Link href="#" className="hover:text-primary transition">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}