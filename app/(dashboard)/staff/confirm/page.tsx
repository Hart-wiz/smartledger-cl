'use client';

import React from 'react';
import Link from 'next/link';

export default function StaffConfirmationPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-32">
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center gap-4">
          <Link 
            href="/staff"
            className="p-1 -ml-1 text-slate-600 dark:text-slate-400 hover:opacity-80 transition-opacity"
          >
            <span className="material-icons-round text-2xl">arrow_back_ios_new</span>
          </Link>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white text-center flex-1 mr-8">Confirmation</h1>
        </div>
      </header>

      <main className="px-5 py-10 max-w-lg mx-auto flex flex-col items-center">
        <div className="mb-8 flex flex-col items-center">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20">
              <span className="material-icons-round text-4xl">check</span>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-center">Staff Member Added!</h2>
          <p className="text-slate-500 dark:text-slate-400 text-center px-4">
            <span className="font-semibold text-slate-900 dark:text-white">John Smith</span> has been registered as a <span className="font-semibold text-slate-900 dark:text-white">Sales Associate</span>.
          </p>
        </div>

        <div className="w-full bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm mb-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Temporary Login Credentials</h3>
          <div className="space-y-5">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5 ml-1">Username</label>
              <div className="flex items-center justify-between bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5">
                <code className="text-sm font-semibold text-slate-900 dark:text-white tracking-wide">john.smith</code>
                <button className="text-primary hover:bg-primary/10 p-1.5 rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-[20px]">content_copy</span>
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5 ml-1">Temporary Password</label>
              <div className="flex items-center justify-between bg-slate-50 dark:bg-background-dark/50 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5">
                <code className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider">SL-82k9P</code>
                <button className="text-primary hover:bg-primary/10 p-1.5 rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-[20px]">content_copy</span>
                </button>
              </div>
            </div>
          </div>
          <p className="mt-6 text-[11px] text-slate-500 dark:text-slate-500 leading-relaxed text-center italic">
            Please share these credentials with the staff member. They will be required to change the password on first login.
          </p>
        </div>

        <div className="w-full space-y-3">
          <Link 
            href="/staff"
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 active:scale-[0.98] transition-all flex items-center justify-center"
          >
            Finish
          </Link>
          <button className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-semibold py-4 rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            <span className="material-icons-round text-lg text-primary">share</span>
            Share Credentials
          </button>
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          <div className="relative -top-6">
            <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 active:scale-95 transition-all ring-4 ring-background-light dark:ring-background-dark">
              <span className="material-icons-round text-2xl">qr_code_scanner</span>
            </button>
          </div>
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-primary text-2xl">people</span>
            <span className="text-[10px] font-medium text-primary">Staff</span>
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
