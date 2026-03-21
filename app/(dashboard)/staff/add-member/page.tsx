'use client';

import React from 'react';
import Link from 'next/link';

export default function AddStaffMemberPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-32">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center gap-4">
          <Link 
            href="/staff"
            className="p-1 -ml-1 text-slate-600 dark:text-slate-400 hover:opacity-80 transition-opacity"
          >
            <span className="material-icons-round text-2xl">arrow_back_ios_new</span>
          </Link>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Add Staff Member</h1>
        </div>
      </header>

      <main className="px-5 py-6 max-w-lg mx-auto">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-1">Full Name</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-slate-500 transition-all shadow-sm outline-none" 
                placeholder="e.g. John Smith" 
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-1">Email Address</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-slate-500 transition-all shadow-sm outline-none" 
                placeholder="john.s@smartledger.com" 
                type="email"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-1">Mobile Number</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary placeholder:text-slate-500 transition-all shadow-sm outline-none" 
                placeholder="+1 (555) 000-0000" 
                type="tel"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-1">Assign Role</label>
              <div className="relative">
                <select className="w-full appearance-none bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-primary focus:border-primary text-slate-900 dark:text-white transition-all shadow-sm outline-none">
                  <option value="sales">Sales Associate</option>
                  <option value="inventory">Inventory Manager</option>
                  <option value="admin">Admin</option>
                  <option value="supervisor">Shift Supervisor</option>
                </select>
                <span className="material-icons-round absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">expand_more</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 ml-1">Permissions</h2>
            <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
              {/* Permission 1: Stock */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <span className="material-icons-round text-xl">inventory_2</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold dark:text-white">Can Manage Stock</p>
                    <p className="text-[11px] text-slate-500">Adjust counts, add products</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary shadow-sm"></div>
                </label>
              </div>

              {/* Permission 2: Sales */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                    <span className="material-icons-round text-xl">payments</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold dark:text-white">Can View Sales</p>
                    <p className="text-[11px] text-slate-500">Access reports and history</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary shadow-sm"></div>
                </label>
              </div>

              {/* Permission 3: Staff */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
                    <span className="material-icons-round text-xl">manage_accounts</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold dark:text-white">Can Edit Staff</p>
                    <p className="text-[11px] text-slate-500">Manage team member details</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary shadow-sm"></div>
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
            <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 mt-4 px-6">
              A secure temporary password will be sent to the email provided above.
            </p>
          </div>
        </form>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">inventory_2</span>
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
            <span className="material-symbols-outlined text-2xl group-hover:scale-110 transition-transform">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </Link>
        </div>
        <div className="h-6 w-full"></div>
      </nav>
    </div>
  );
}
