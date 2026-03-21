'use client';

import React from 'react';
import Link from 'next/link';

export default function AddStaffPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-24 relative">
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center gap-4">
          <Link 
            href="/staff"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:opacity-80 transition-opacity"
          >
            <span className="material-icons-round">arrow_back_ios_new</span>
          </Link>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Add New Staff</h1>
        </div>
      </header>

      <main className="px-5 py-6 max-w-lg mx-auto">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 ml-1">Full Name</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all shadow-sm outline-none" 
                placeholder="e.g. Robert Fox" 
                type="text"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 ml-1">Email Address</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all shadow-sm outline-none" 
                placeholder="robert.fox@example.com" 
                type="email"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 ml-1">Phone Number</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-slate-400 dark:placeholder:text-slate-600 transition-all shadow-sm outline-none" 
                placeholder="+1 (555) 000-0000" 
                type="tel"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 ml-1">Role</label>
              <div className="relative">
                <select className="w-full appearance-none bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all shadow-sm pr-10 outline-none">
                  <option value="">Select a role</option>
                  <option value="sales">Sales Associate</option>
                  <option value="inventory">Inventory Manager</option>
                  <option value="supervisor">Shift Supervisor</option>
                </select>
                <span className="material-icons-round absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 ml-1">Permissions</h2>
            <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800">
              {/* Permission 1 */}
              <div className="flex items-center justify-between p-4">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Can Upload Stock</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Allow scanning and adding new items</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              {/* Permission 2 */}
              <div className="flex items-center justify-between p-4">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Can View Reports</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Access to sales analytics and history</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
              {/* Permission 3 */}
              <div className="flex items-center justify-between p-4">
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Can Manage Others</span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">Edit staff profiles and permissions</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Link 
              href="/staff/confirm"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/25 active:scale-[0.98] transition-all flex items-center justify-center"
            >
              Create Account
            </Link>
            <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 mt-4 px-4 leading-relaxed">
              An invitation will be sent to the email address provided to set up their password.
            </p>
          </div>
        </form>
      </main>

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
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group">
            <span className="material-icons-round text-primary text-2xl group-hover:scale-110 transition-transform">people</span>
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
