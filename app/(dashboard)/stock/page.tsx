'use client';

import React from 'react';
import Link from 'next/link';

export default function StockPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">Inventory</h1>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
              <span className="material-icons-outlined text-slate-600 dark:text-slate-300">sort</span>
            </button>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative mb-4">
          <span className="material-icons-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
          <input 
            className="w-full bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 rounded-xl pl-11 pr-4 py-2.5 text-sm focus:ring-primary focus:border-primary transition-all dark:text-white" 
            placeholder="Search stock by name or SKU..." 
            type="text"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button className="px-4 py-1.5 rounded-full bg-primary text-white text-xs font-semibold whitespace-nowrap">All Items</button>
          <button className="px-4 py-1.5 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold whitespace-nowrap">Low Stock</button>
          <button className="px-4 py-1.5 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold whitespace-nowrap">Out of Stock</button>
          <button className="px-4 py-1.5 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold whitespace-nowrap">Dairy</button>
          <button className="px-4 py-1.5 rounded-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold whitespace-nowrap">Produce</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-5 py-4 space-y-3">
        {/* Item 1 */}
        <div className="bg-white dark:bg-surface-dark p-3 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex gap-4 items-center group hover:border-primary/30 transition-colors">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
            <img 
              alt="Organic Milk" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Organic Milk 1L</h3>
                <p className="text-[10px] font-mono text-slate-400">#SKU-001</p>
              </div>
              <button className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                <span className="material-icons-round text-lg">qr_code_2</span>
              </button>
            </div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Stock</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">50 units</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
                <p className="text-sm font-bold text-primary">$4.50</p>
              </div>
            </div>
          </div>
        </div>

        {/* Item 2 (Low Stock) */}
        <div className="bg-white dark:bg-surface-dark p-3 rounded-2xl shadow-sm border border-red-100 dark:border-red-900/30 flex gap-4 items-center relative overflow-hidden group hover:border-red-500/50 transition-colors">
          <div className="absolute top-0 right-0 px-2 py-0.5 bg-red-500 text-[8px] font-bold text-white rounded-bl-lg uppercase tracking-tighter">Low Stock</div>
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
            <img 
              alt="Avocado" 
              className="w-full h-full object-cover opacity-80" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Hass Avocado</h3>
                <p className="text-[10px] font-mono text-slate-400">#SKU-042</p>
              </div>
              <button className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                <span className="material-icons-round text-lg">qr_code_2</span>
              </button>
            </div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Stock</p>
                <p className="text-sm font-bold text-red-500">3 units</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
                <p className="text-sm font-bold text-primary">$1.20</p>
              </div>
            </div>
          </div>
        </div>

        {/* Item 3 */}
        <div className="bg-white dark:bg-surface-dark p-3 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex gap-4 items-center group hover:border-primary/30 transition-colors">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
            <img 
              alt="Whole Wheat Bread" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Whole Wheat Bread</h3>
                <p className="text-[10px] font-mono text-slate-400">#SKU-015</p>
              </div>
              <button className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                <span className="material-icons-round text-lg">qr_code_2</span>
              </button>
            </div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Stock</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">24 units</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
                <p className="text-sm font-bold text-primary">$3.10</p>
              </div>
            </div>
          </div>
        </div>

        {/* Item 4 */}
        <div className="bg-white dark:bg-surface-dark p-3 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex gap-4 items-center group hover:border-primary/30 transition-colors">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
            <img 
              alt="Greek Yogurt" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Greek Yogurt 500g</h3>
                <p className="text-[10px] font-mono text-slate-400">#SKU-089</p>
              </div>
              <button className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:text-primary transition-colors">
                <span className="material-icons-round text-lg">qr_code_2</span>
              </button>
            </div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Stock</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">112 units</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
                <p className="text-sm font-bold text-primary">$5.75</p>
              </div>
            </div>
          </div>
        </div>

        {/* Item 5 (Out of Stock) */}
        <div className="bg-white dark:bg-surface-dark p-3 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex gap-4 items-center opacity-70 group hover:border-slate-400 transition-colors">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 grayscale">
            <img 
              alt="Brown Eggs" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white truncate">Brown Eggs (Doz.)</h3>
                <p className="text-[10px] font-mono text-slate-400">#SKU-102</p>
              </div>
              <button className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-400">
                <span className="material-icons-round text-lg">qr_code_2</span>
              </button>
            </div>
            <div className="flex items-end justify-between mt-2">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Stock</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-tighter">Out of Stock</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 dark:text-slate-400">Price</p>
                <p className="text-sm font-bold text-primary">$6.50</p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-20"></div>
      </main>

      {/* Floating Add Button */}
      <Link 
        href="/stock/add"
        className="fixed right-6 bottom-24 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40"
      >
        <span className="material-icons-round text-3xl">add</span>
      </Link>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          {/* Home */}
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          {/* Stock (Active) */}
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl group-hover:scale-110 transition-transform">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          {/* Scan */}
          <div className="relative -top-6">
            <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 hover:bg-primary/90 active:scale-95 transition-all ring-4 ring-background-light dark:ring-background-dark">
              <span className="material-icons-round text-2xl">qr_code_scanner</span>
            </button>
          </div>
          {/* Staff */}
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">people</span>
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
