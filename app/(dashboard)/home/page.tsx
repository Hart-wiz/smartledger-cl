import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-24">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img 
                alt="Admin Profile" 
                className="w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
              />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-background-dark rounded-full"></span>
            </div>
            <div>
              <h1 className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">Dashboard</h1>
              <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">Hello, Admin</p>
            </div>
          </div>
          <button className="relative p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <span className="material-icons-outlined text-slate-600 dark:text-slate-300">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-5 py-6 space-y-8">
        {/* KPI Grid */}
        <section className="grid grid-cols-2 gap-4">
          {/* Total Sales Card (Large, spans 2 cols) */}
          <div className="col-span-2 bg-white dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-icons-outlined text-6xl text-primary">payments</span>
            </div>
            <div className="relative z-10">
              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total Sales (Today)</p>
              <div className="flex items-baseline gap-2">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">$12,450</h2>
                <span className="inline-flex items-center text-xs font-semibold text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                  <span className="material-icons-round text-[14px] mr-0.5">trending_up</span> 12%
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2">vs. $11,100 yesterday</p>
            </div>
          </div>

          {/* Active Staff Card */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <span className="material-icons-outlined text-primary text-xl">badge</span>
              </div>
              <span className="text-xs font-medium text-slate-400">On Duty</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                4<span className="text-lg text-slate-400 font-normal">/6</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Active Staff</p>
            </div>
          </div>

          {/* Low Stock Card */}
          <div className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-red-100 dark:border-red-900/30 flex flex-col justify-between h-32 relative overflow-hidden">
            <div className="absolute inset-0 bg-red-500/5 dark:bg-red-500/10 pointer-events-none"></div>
            <div className="flex justify-between items-start relative z-10">
              <div className="p-2 bg-red-50 dark:bg-red-900/20 rounded-lg">
                <span className="material-icons-outlined text-red-500 text-xl">inventory_2</span>
              </div>
              <span className="text-xs font-medium text-red-600 dark:text-red-400 animate-pulse">Alert</span>
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">3</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Low Stock Items</p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <span className="material-icons-outlined text-sm">bolt</span> Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <button className="flex flex-col items-center justify-center p-4 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 active:scale-95 transition-all group">
              <div className="mb-2 p-2 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors">
                <span className="material-icons-round text-2xl">person_add</span>
              </div>
              <span className="text-sm font-medium">Add Staff</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 bg-slate-800 dark:bg-surface-dark border border-slate-700 dark:border-slate-700 text-white rounded-xl hover:bg-slate-700 dark:hover:bg-slate-700 active:scale-95 transition-all group">
              <div className="mb-2 p-2 bg-slate-700 dark:bg-slate-800 rounded-full group-hover:bg-slate-600 transition-colors">
                <span className="material-icons-round text-2xl text-blue-400">qr_code_scanner</span>
              </div>
              <span className="text-sm font-medium">Scan Stock</span>
            </button>
          </div>
        </section>

        {/* Recent Activity Feed */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Activity</h3>
            <a className="text-xs text-primary hover:text-primary/80 font-medium" href="#">View All</a>
          </div>
          <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {/* Activity Item 1: Sale */}
            <div className="p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center shrink-0">
                <span className="material-icons-round text-green-600 dark:text-green-400 text-lg">point_of_sale</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Sale #1024</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Transaction completed</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">+$45.00</p>
                <p className="text-xs text-slate-400">2m ago</p>
              </div>
            </div>
            {/* Activity Item 2: Inventory */}
            <div className="p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center shrink-0">
                <span className="material-icons-round text-orange-600 dark:text-orange-400 text-lg">inventory</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Stock Update</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Added 50 units of Milk</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">Inventory</p>
                <p className="text-xs text-slate-400">15m ago</p>
              </div>
            </div>
            {/* Activity Item 3: Staff */}
            <div className="p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center shrink-0">
                <span className="material-icons-round text-primary text-lg">schedule</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">John D.</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Clocked In - Morning Shift</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-green-500">On Time</p>
                <p className="text-xs text-slate-400">8:00 AM</p>
              </div>
            </div>
            {/* Activity Item 4: Sale */}
            <div className="p-4 flex items-center gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center shrink-0">
                <span className="material-icons-round text-green-600 dark:text-green-400 text-lg">point_of_sale</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">Sale #1023</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Transaction completed</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-slate-900 dark:text-white">+$120.50</p>
                <p className="text-xs text-slate-400">8:15 AM</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Spacer for Tab Bar */}
        <div className="h-10"></div>
      </main>

      {/* Bottom Navigation Bar (iOS Style) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          {/* Dashboard (Active) */}
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl group-hover:scale-110 transition-transform">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          {/* Inventory */}
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          {/* Floating Scan Button */}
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
        {/* iPhone Home Indicator Spacer */}
        <div className="h-6 w-full"></div>
      </nav>
    </div>
  );
}
