'use client';

import React from 'react';
import Link from 'next/link';

export default function StaffPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-24">
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Staff Directory</h1>
          <div className="flex items-center gap-2">
            <Link 
              href="/staff/add"
              title="Add New Staff (Variant 1)"
              className="px-3 py-1.5 bg-primary text-white text-[10px] font-bold rounded-lg shadow-lg shadow-primary/20 flex items-center gap-1.5 active:scale-95 transition-all"
            >
              <span className="material-icons-round text-sm">person_add</span>
              NEW STAFF
            </Link>
            <Link 
              href="/staff/add-member"
              title="Add Staff Member (Variant 2)"
              className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 active:scale-95 transition-all"
            >
              <span className="material-icons-round text-sm">group_add</span>
              MEMBER
            </Link>
          </div>
        </div>
        <div className="relative">
          <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
          <input 
            className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-primary focus:border-primary placeholder:text-slate-500 transition-all shadow-sm dark:text-white" 
            placeholder="Search name or role..." 
            type="text"
          />
        </div>
      </header>

      <main className="px-5 py-6">
        <div className="space-y-4">
          {/* Marcus Chen */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 group hover:border-primary/30 transition-colors">
            <div className="relative shrink-0">
              <img 
                alt="Marcus Chen" 
                className="w-14 h-14 rounded-full object-cover border-2 border-slate-100 dark:border-slate-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
              />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Marcus Chen</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">Active</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Senior Sales</p>
              <div className="flex items-center gap-1 mt-1 text-slate-400">
                <span className="material-icons-round text-[14px]">history</span>
                <span className="text-[11px]">Last sale: 10m ago</span>
              </div>
            </div>
            <Link 
              href="/staff/manage"
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-95"
            >
              Manage
            </Link>
          </div>

          {/* Sarah Jenkins */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 group hover:border-primary/30 transition-colors">
            <div className="relative shrink-0">
              <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                <span className="material-icons-round text-2xl">person</span>
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Sarah Jenkins</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">Active</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Inventory Manager</p>
              <div className="flex items-center gap-1 mt-1 text-slate-400">
                <span className="material-icons-round text-[14px]">update</span>
                <span className="text-[11px]">Stock scan: 2h ago</span>
              </div>
            </div>
            <Link 
              href="/staff/manage"
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-95"
            >
              Manage
            </Link>
          </div>

          {/* David Miller */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 opacity-75 group hover:border-primary/30 transition-colors">
            <div className="relative shrink-0">
              <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                <span className="material-icons-round text-2xl">person</span>
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-slate-400 border-2 border-white dark:border-surface-dark rounded-full"></span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white truncate">David Miller</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-400/10 px-1.5 py-0.5 rounded">Offline</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Sales Associate</p>
              <div className="flex items-center gap-1 mt-1 text-slate-400">
                <span className="material-symbols-outlined text-[14px]">logout</span>
                <span className="text-[11px]">Clock out: Yesterday</span>
              </div>
            </div>
            <Link 
              href="/staff/manage"
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-95"
            >
              Manage
            </Link>
          </div>

          {/* Elena Rossi */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex items-center gap-4 group hover:border-primary/30 transition-colors">
            <div className="relative shrink-0">
              <div className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                <span className="material-icons-round text-2xl">person</span>
              </div>
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Elena Rossi</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">Active</span>
              </div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Shift Supervisor</p>
              <div className="flex items-center gap-1 mt-1 text-slate-400">
                <span className="material-icons-round text-[14px]">history</span>
                <span className="text-[11px]">Action: Audit completed</span>
              </div>
            </div>
            <Link 
              href="/staff/manage"
              className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 px-3 py-2 rounded-lg text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-95"
            >
              Manage
            </Link>
          </div>
        </div>
      </main>

      <Link 
        href="/staff/add"
        className="fixed right-6 bottom-28 w-14 h-14 bg-primary text-white rounded-full shadow-xl shadow-primary/40 flex items-center justify-center active:scale-90 transition-transform z-50 hover:bg-primary/90"
      >
        <span className="material-icons-round text-3xl">add</span>
      </Link>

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
