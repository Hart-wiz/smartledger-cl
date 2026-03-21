'use client';

import React from 'react';
import Link from 'next/link';

export default function ManageStaffPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <Link href="/staff" className="w-10 h-10 flex items-center justify-start text-slate-900 dark:text-white">
            <span className="material-icons-round">arrow_back_ios</span>
          </Link>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Manage Staff</h1>
          <div className="w-10"></div>
        </div>
      </header>

      <main className="px-5 py-6 space-y-6 max-w-lg mx-auto">
        {/* Profile Card */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img 
              alt="Marcus Chen" 
              className="w-24 h-24 rounded-full object-cover border-4 border-white dark:border-surface-dark shadow-xl" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
            <span className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-white dark:border-surface-dark rounded-full"></span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Marcus Chen</h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">Senior Sales</p>
        </div>

        {/* Permissions Table Style */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1">Permissions</h3>
          <div className="bg-white dark:bg-surface-dark rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="material-icons-outlined text-primary">point_of_sale</span>
                <span className="font-medium">Process Sales</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary shadow-sm transition-all"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="material-icons-outlined text-primary">inventory_2</span>
                <span className="font-medium">Upload Stock</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary shadow-sm transition-all"></div>
              </label>
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">qr_code_2</span>
                <span className="font-medium">Generate QR Codes</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary shadow-sm transition-all"></div>
              </label>
            </div>
          </div>
        </section>

        {/* Weekly Performance Logic */}
        <section className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1">Activity Overview</h3>
          <div className="bg-white dark:bg-surface-dark p-5 rounded-2xl border border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Weekly Performance</p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">$4,280.50</p>
              </div>
              <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-md">+12.5%</span>
            </div>
            <div className="flex items-end justify-between h-20 gap-2">
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[40%]"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[65%]"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[45%]"></div>
              <div className="w-full bg-primary/40 rounded-t-sm h-[80%]"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[60%]"></div>
              <div className="w-full bg-primary rounded-t-sm h-[100%]"></div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[30%]"></div>
            </div>
            <div className="flex justify-between mt-2 text-[10px] font-semibold text-slate-400 uppercase">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </section>

        {/* Actions Logic */}
        <section className="space-y-3 pb-8">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ml-1">Actions</h3>
          <div className="space-y-3">
            <Link href="/staff/logs" className="w-full bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 p-4 rounded-xl flex items-center justify-between group active:scale-[0.98] transition-all">
              <div className="flex items-center gap-3">
                <span className="material-icons-outlined text-slate-400 group-hover:text-primary">list_alt</span>
                <span className="font-semibold">View Detailed Logs</span>
              </div>
              <span className="material-icons-round text-slate-300">chevron_right</span>
            </Link>
            <Link href="/staff/reset-password" className="w-full bg-white dark:bg-surface-dark border border-slate-100 dark:border-slate-800 p-4 rounded-xl flex items-center justify-between group active:scale-[0.98] transition-all">
              <div className="flex items-center gap-3">
                <span className="material-icons-outlined text-slate-400 group-hover:text-primary">lock_reset</span>
                <span className="font-semibold">Reset Password</span>
              </div>
              <span className="material-icons-round text-slate-300">chevron_right</span>
            </Link>
            <button className="w-full bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 p-4 rounded-xl flex items-center justify-between active:scale-[0.98] transition-all">
              <div className="flex items-center gap-3">
                <span className="material-icons-outlined text-red-500">person_off</span>
                <span className="font-semibold text-red-600 dark:text-red-400">Deactivate Account</span>
              </div>
              <span className="material-icons-round text-red-300 dark:text-red-900/50">chevron_right</span>
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          <div className="relative -top-6">
            <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:bg-primary/90 active:scale-95 transition-all ring-4 ring-background-light dark:ring-background-dark">
              <span className="material-icons-round text-2xl">qr_code_scanner</span>
            </button>
          </div>
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl">people</span>
            <span className="text-[10px] font-medium">Staff</span>
          </Link>
          <Link href="/settings" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </Link>
        </div>
        <div className="h-6 w-full"></div>
      </nav>
    </div>
  );
}
