'use client';

import React from 'react';
import Link from 'next/link';

export default function ActivityLogsPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-32">
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <Link href="/staff/manage" className="w-10 h-10 flex items-center justify-start text-slate-900 dark:text-white active:opacity-50 transition-opacity">
            <span className="material-icons-round">arrow_back_ios</span>
          </Link>
          <div className="text-center">
            <h1 className="text-lg font-bold text-slate-900 dark:text-white">Activity Logs</h1>
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Marcus Chen</p>
          </div>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="px-5 py-4 space-y-6 max-w-lg mx-auto">
        <div className="flex gap-2 overflow-x-auto no-scrollbar py-2">
          <button className="px-5 py-2 rounded-full bg-primary text-white text-sm font-semibold whitespace-nowrap shadow-md shadow-primary/20">All</button>
          <button className="px-5 py-2 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium whitespace-nowrap active:bg-slate-50 dark:active:bg-slate-800 transition-colors">Sales</button>
          <button className="px-5 py-2 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium whitespace-nowrap active:bg-slate-50 dark:active:bg-slate-800 transition-colors">Inventory</button>
          <button className="px-5 py-2 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium whitespace-nowrap active:bg-slate-50 dark:active:bg-slate-800 transition-colors">System</button>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-slate-200 before:via-slate-200 before:to-transparent dark:before:from-slate-800 dark:before:via-slate-800 dark:before:to-transparent">
          {/* Day 1 */}
          <div className="relative flex items-start group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/20 ring-4 ring-background-light dark:ring-background-dark z-10">
              <span className="material-icons-round text-green-600 dark:text-green-400 text-xl">sell</span>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Processed Sale #1234</h4>
                <span className="text-[11px] font-medium text-slate-500">10:45 AM</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Total value: <span className="font-semibold text-slate-900 dark:text-slate-200">$142.00</span></p>
            </div>
          </div>

          <div className="relative flex items-start group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-500/20 ring-4 ring-background-light dark:ring-background-dark z-10">
              <span className="material-icons-round text-blue-600 dark:text-blue-400 text-xl">inventory_2</span>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Uploaded Inventory</h4>
                <span className="text-[11px] font-medium text-slate-500">09:15 AM</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Added <span className="font-semibold text-slate-900 dark:text-slate-200">10 units</span> of Coffee Beans (Arabica)</p>
            </div>
          </div>

          <div className="relative flex items-start group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 ring-4 ring-background-light dark:ring-background-dark z-10">
              <span className="material-icons-round text-slate-500 dark:text-slate-400 text-xl">login</span>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Logged In</h4>
                <span className="text-[11px] font-medium text-slate-500">08:00 AM</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Device: iPhone 14 Pro Max</p>
            </div>
          </div>

          {/* Date Separator */}
          <div className="flex items-center gap-2 ml-14 py-2">
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800"></div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Yesterday, Oct 24</span>
            <div className="h-px flex-1 bg-slate-100 dark:bg-slate-800"></div>
          </div>

          {/* Day 2 */}
          <div className="relative flex items-start group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 dark:bg-green-500/20 ring-4 ring-background-light dark:ring-background-dark z-10">
              <span className="material-icons-round text-green-600 dark:text-green-400 text-xl">sell</span>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Processed Sale #1233</h4>
                <span className="text-[11px] font-medium text-slate-500">05:40 PM</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Total value: <span className="font-semibold text-slate-900 dark:text-slate-200">$89.50</span></p>
            </div>
          </div>

          <div className="relative flex items-start group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-500/20 ring-4 ring-background-light dark:ring-background-dark z-10">
              <span className="material-symbols-outlined text-amber-600 dark:text-amber-400 text-xl">qr_code_2</span>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Generated QR Code</h4>
                <span className="text-[11px] font-medium text-slate-500">04:22 PM</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Item: <span className="font-semibold text-slate-900 dark:text-slate-200">Ceramic Mug (Black)</span></p>
            </div>
          </div>

          <div className="relative flex items-start group">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 dark:bg-blue-500/20 ring-4 ring-background-light dark:ring-background-dark z-10">
              <span className="material-icons-round text-blue-600 dark:text-blue-400 text-xl">inventory_2</span>
            </div>
            <div className="ml-4 flex-1">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Updated Inventory</h4>
                <span className="text-[11px] font-medium text-slate-500">02:10 PM</span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Corrected count for <span className="font-semibold text-slate-900 dark:text-slate-200">Milk Carton</span> (-2 units)</p>
            </div>
          </div>
        </div>

        <div className="text-center pt-4">
          <button className="text-primary font-semibold text-sm py-2 px-4 rounded-lg active:bg-primary/10 transition-colors">
            Load More History
          </button>
        </div>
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
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl group-hover:scale-110 transition-transform">people</span>
            <span className="text-[10px] font-medium">Staff</span>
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
