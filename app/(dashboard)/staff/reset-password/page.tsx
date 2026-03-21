'use client';

import React from 'react';
import Link from 'next/link';

export default function ResetPasswordPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen flex flex-col pb-32">
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <Link href="/staff/manage" className="w-10 h-10 flex items-center justify-start text-slate-900 dark:text-white active:opacity-50 transition-opacity">
            <span className="material-icons-round">arrow_back_ios</span>
          </Link>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Reset Password</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="flex-1 px-5 py-8 space-y-8 max-w-lg mx-auto w-full">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img 
              alt="Marcus Chen" 
              className="w-20 h-20 rounded-full object-cover border-4 border-white dark:border-surface-dark shadow-xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Marcus Chen</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-sm">Senior Sales</p>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1" htmlFor="new-password">New Password</label>
              <div className="relative">
                <input className="w-full h-14 bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl px-4 pr-12 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none" id="new-password" placeholder="Enter new password" type="password"/>
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors" type="button">
                  <span className="material-icons-outlined">visibility</span>
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1" htmlFor="confirm-password">Confirm New Password</label>
              <div className="relative">
                <input className="w-full h-14 bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl px-4 pr-12 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 outline-none" id="confirm-password" placeholder="Confirm your new password" type="password"/>
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors" type="button">
                  <span className="material-icons-outlined">visibility</span>
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-center">
            <button className="flex items-center gap-2 text-primary font-semibold text-sm active:opacity-70 transition-opacity" type="button">
              <span className="material-icons-outlined text-lg">auto_fix_high</span>
              Generate Strong Password
            </button>
          </div>
        </form>

        <div className="bg-blue-50/50 dark:bg-blue-500/5 border border-blue-100 dark:border-blue-500/10 rounded-xl p-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-2">Password Requirements</h4>
          <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
              At least 8 characters long
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
              Include at least one uppercase letter
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-600"></span>
              Include at least one number or symbol
            </li>
          </ul>
        </div>
      </main>

      <footer className="p-5 pb-8 bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-lg mx-auto">
          <Link 
            href="/staff/reset-success"
            className="w-full h-14 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            Update Password
          </Link>
        </div>
      </footer>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          <div className="relative -top-6">
            <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:bg-primary/90 active:scale-95 transition-all ring-4 ring-background-light dark:ring-background-dark">
              <span className="material-icons-round text-2xl">qr_code_scanner</span>
            </button>
          </div>
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl group-hover:scale-110 transition-transform text-primary">people</span>
            <span className="text-[10px] font-medium text-primary">Staff</span>
          </Link>
          <Link href="/settings" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </Link>
        </div>
        <div className="h-6 w-full"></div>
      </nav>
    </div>
  );
}
