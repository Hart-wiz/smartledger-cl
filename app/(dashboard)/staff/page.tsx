import React from 'react';
import Link from 'next/link';

export default function StaffPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-24">
      <header className="sticky top-0 z-30 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Staff Directory</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Manage your team and performance</p>
          </div>
          <button className="bg-primary text-white p-3 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center active:scale-95 transition-transform">
            <span className="material-icons-round">person_add</span>
          </button>
        </div>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">
              search
            </span>
            <input 
              className="w-full bg-white dark:bg-surface-dark border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary shadow-sm dark:text-white placeholder:text-slate-500" 
              placeholder="Search staff by name or role..." 
              type="text"
            />
          </div>
          <button className="bg-white dark:bg-surface-dark p-3 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <span className="material-icons-outlined text-slate-600 dark:text-slate-300">tune</span>
          </button>
        </div>
      </header>

      <main className="px-5 py-6">
        {/* Horizontal Scroll Summary */}
        <div className="flex gap-3 mb-8 overflow-x-auto no-scrollbar">
          <div className="bg-white dark:bg-surface-dark px-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 shrink-0">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">On Duty</p>
            <p className="text-lg font-bold text-green-500">12 Members</p>
          </div>
          <div className="bg-white dark:bg-surface-dark px-4 py-3 rounded-2xl border border-slate-100 dark:border-slate-800 shrink-0">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 mb-1">Total Sales</p>
            <p className="text-lg font-bold text-slate-900 dark:text-white">$3,420.00</p>
          </div>
        </div>

        {/* Staff List */}
        <div className="space-y-4">
          {/* Staff Item 1: Sarah Jenkins */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:bg-slate-50 dark:active:bg-slate-800 transition-colors cursor-pointer group">
            <div className="flex items-start gap-4">
              <div className="relative">
                <img 
                  alt="Sarah Jenkins" 
                  className="w-14 h-14 rounded-full border-2 border-slate-100 dark:border-slate-700 object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white truncate">Sarah Jenkins</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Senior Sales Associate</p>
                  </div>
                  <span className="text-[10px] font-bold bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded uppercase tracking-tight">On Duty</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-50 dark:border-slate-800 pt-3">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase">Daily Sales</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">$1,240.00</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] text-slate-400 uppercase">Performance</span>
                    <span className="text-sm font-semibold text-green-500">98%</span>
                  </div>
                </div>
              </div>
              <span className="material-icons-outlined text-slate-300 dark:text-slate-600 mt-1">chevron_right</span>
            </div>
          </div>

          {/* Staff Item 2: Marcus Wright */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:bg-slate-50 dark:active:bg-slate-800 transition-colors cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center border-2 border-slate-100 dark:border-slate-700">
                  <span className="text-lg font-bold text-primary">MW</span>
                </div>
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-slate-400 border-2 border-white dark:border-surface-dark rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white truncate">Marcus Wright</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Inventory Lead</p>
                  </div>
                  <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-1 rounded uppercase tracking-tight">Off Duty</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-50 dark:border-slate-800 pt-3">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase">Daily Stock</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">45 Items</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] text-slate-400 uppercase">Activity</span>
                    <span className="text-sm font-semibold text-slate-400">4h ago</span>
                  </div>
                </div>
              </div>
              <span className="material-icons-outlined text-slate-300 dark:text-slate-600 mt-1">chevron_right</span>
            </div>
          </div>

          {/* Staff Item 3: Elena Rodriguez */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:bg-slate-50 dark:active:bg-slate-800 transition-colors cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="relative">
                <img 
                  alt="Elena Rodriguez" 
                  className="w-14 h-14 rounded-full border-2 border-slate-100 dark:border-slate-700 object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
                />
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white truncate">Elena Rodriguez</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Sales Floor Executive</p>
                  </div>
                  <span className="text-[10px] font-bold bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded uppercase tracking-tight">On Duty</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-50 dark:border-slate-800 pt-3">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase">Daily Sales</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">$845.50</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] text-slate-400 uppercase">Shift Status</span>
                    <span className="text-sm font-semibold text-blue-500">In Progress</span>
                  </div>
                </div>
              </div>
              <span className="material-icons-outlined text-slate-300 dark:text-slate-600 mt-1">chevron_right</span>
            </div>
          </div>

          {/* Staff Item 4: Thomas K. */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm active:bg-slate-50 dark:active:bg-slate-800 transition-colors cursor-pointer">
            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-purple-500/10 flex items-center justify-center border-2 border-slate-100 dark:border-slate-700">
                  <span className="text-lg font-bold text-purple-500">TK</span>
                </div>
                <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white truncate">Thomas K.</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Store Manager</p>
                  </div>
                  <span className="text-[10px] font-bold bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-1 rounded uppercase tracking-tight">On Duty</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-50 dark:border-slate-800 pt-3">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-400 uppercase">Team Sales</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">$3,420.00</span>
                  </div>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] text-slate-400 uppercase">Uptime</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">7.2 hrs</span>
                  </div>
                </div>
              </div>
              <span className="material-icons-outlined text-slate-300 dark:text-slate-600 mt-1">chevron_right</span>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          {/* Home */}
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          {/* Stock */}
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          {/* Scan */}
          <div className="relative -top-6">
            <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:bg-primary/90 active:scale-95 transition-all ring-4 ring-background-light dark:ring-background-dark">
              <span className="material-icons-round text-2xl">qr_code_scanner</span>
            </button>
          </div>
          {/* Staff (Active) */}
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl group-hover:scale-110 transition-transform">people</span>
            <span className="text-[10px] font-medium">Staff</span>
          </Link>
          {/* Settings */}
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
