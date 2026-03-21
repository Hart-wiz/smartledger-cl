'use client';

import React from 'react';
import Link from 'next/link';

export default function StockConfirmationPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased overflow-x-hidden min-h-screen">
      <header className="sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md px-5 py-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-center">
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Confirmation</h1>
        </div>
      </header>
      
      <main className="px-6 pb-32 flex flex-col items-center max-w-md mx-auto min-h-[calc(100dvh-140px)]">
        <div className="mt-8 mb-6 flex flex-col items-center">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
            <span className="material-icons-round text-green-500 text-6xl">check_circle</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Stock Added Successfully!</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 text-center font-medium">Item is now available in inventory</p>
        </div>

        <div className="w-full bg-white dark:bg-surface-dark rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary mb-1 block">New Item Summary</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Organic Almond Milk</h3>
              <p className="text-xs font-mono text-slate-400 mt-1">ID: SKU-2938-ALM</p>
            </div>
            <div className="bg-slate-50 dark:bg-background-dark p-2 rounded-xl border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <span className="material-icons-round text-3xl">qr_code_2</span>
            </div>
          </div>
          
          <div className="flex items-center justify-center py-4 bg-slate-50 dark:bg-background-dark rounded-2xl mb-2">
            <div className="bg-white p-3 rounded-xl shadow-inner">
              <img 
                alt="QR Code" 
                className="w-32 h-32" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiYMJQVUMVQOmOX-d_-VYeZmYXM10kJX0WMjVZKCQZZyj3-OZ7pbtqncUYad9LJtBIFfDtYobINTVLhEpXP82YmHKRqWHv4nhDDlvkzllZt1jcI_7vvRZ7EmzpjqUvIqSUm43oHLF4f0jJM3CDqDoryA4zvM6Lahg4PsBzVdr8v72l-AzDjgwamII_TbsM-AXX733-sQ37RdcvyykAH74Vi9lF49RDG4uVbgTdf9ETuOXIVrCbM_0jZ90u3MVv5IQ54Ji0NbLvpDDR"
              />
            </div>
          </div>
          <p className="text-[10px] text-center text-slate-400 uppercase tracking-tighter font-bold">Scan to view item details</p>
        </div>

        <div className="w-full space-y-3">
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
            <span className="material-icons-round text-xl">print</span>
            Print QR Code Now
          </button>
          <Link 
            href="/stock/add"
            className="w-full bg-slate-100 dark:bg-surface-dark text-slate-900 dark:text-white font-semibold py-4 rounded-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <span className="material-icons-round text-xl">add</span>
            Add Another Item
          </Link>
          <Link 
            href="/stock"
            className="w-full bg-transparent text-slate-500 dark:text-slate-400 font-medium py-3 text-sm text-center active:opacity-50 transition-opacity"
          >
            Done
          </Link>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          <div className="relative -top-6">
            <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 ring-4 ring-background-light dark:ring-background-dark">
              <span className="material-icons-round text-2xl">qr_code_scanner</span>
            </button>
          </div>
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">people</span>
            <span className="text-[10px] font-medium">Staff</span>
          </Link>
          <Link href="/settings" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </Link>
        </div>
        <div className="h-6 w-full"></div>
      </nav>
    </div>
  );
}
