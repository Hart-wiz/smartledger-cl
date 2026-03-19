import React from 'react';
import Link from 'next/link';

export default function SettingsPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-32">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Settings</h1>
          <button className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            <span className="material-icons-outlined">search</span>
          </button>
        </div>
      </header>

      <main className="px-5 py-6 space-y-8 max-w-lg mx-auto">
        {/* Profile Section */}
        <section className="flex flex-col items-center gap-3">
          <div className="relative">
            <img 
              alt="Admin Profile" 
              className="w-24 h-24 rounded-full border-4 border-slate-200 dark:border-slate-800 shadow-sm" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlINFAl9G_errzPy8uDiFCrI9OVsexmThiXCuUlQHmncvbci-HTEVPTVjeam4El1ffk0wzsJ4NMsp5J5VpeeS2h41uP-c9vSlKxRNQGS6qF5S32WCkJq5tgKnbMFxvkmIQdIZyjBjxdW1bYNbAhMircAlahNkOSI0N8IeAChFP4G5fGD_pAbSLYhNisxZb89nKRktJbcgQ9u_MF5hZi24OcZIEAM88PBN00D1PgDAjRpoOjPAotTdASlJMwiRVEI3ObjGHFtz1j6ku"
            />
            <button className="absolute bottom-0 right-0 bg-primary p-2 rounded-full border-2 border-white dark:border-background-dark text-white shadow-lg active:scale-90 transition-transform">
              <span className="material-icons-round text-sm">edit</span>
            </button>
          </div>
          <div className="text-center">
            <h2 className="text-xl font-bold dark:text-white">Admin User</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Shop Administrator</p>
          </div>
        </section>

        <div className="space-y-6">
          {/* Account Settings */}
          <section>
            <h3 className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Account Settings</h3>
            <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">person</span>
                  </div>
                  <span className="font-medium text-sm">Profile Details</span>
                </div>
                <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">lock</span>
                  </div>
                  <span className="font-medium text-sm">Password & Security</span>
                </div>
                <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
              </div>
            </div>
          </section>

          {/* Business Information */}
          <section>
            <h3 className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Business Information</h3>
            <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">storefront</span>
                  </div>
                  <span className="font-medium text-sm">Shop Name</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Main Branch</span>
                  <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">location_on</span>
                  </div>
                  <span className="font-medium text-sm">Business Address</span>
                </div>
                <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">payments</span>
                  </div>
                  <span className="font-medium text-sm">Currency</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">USD ($)</span>
                  <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
                </div>
              </div>
            </div>
          </section>

          {/* System Settings */}
          <section>
            <h3 className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">System</h3>
            <div className="bg-white dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">vpn_key</span>
                  </div>
                  <span className="font-medium text-sm">Staff Permissions</span>
                </div>
                <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">notifications</span>
                  </div>
                  <span className="font-medium text-sm">Notification Preferences</span>
                </div>
                <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
              </div>
              <div className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <span className="material-icons-round text-lg group-hover:scale-110 transition-transform">palette</span>
                  </div>
                  <span className="font-medium text-sm">App Appearance</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Dark Mode</span>
                  <span className="material-icons-round text-slate-300 dark:text-slate-600">chevron_right</span>
                </div>
              </div>
            </div>
          </section>

          {/* Log Out */}
          <section className="pt-4">
            <Link 
              href="/login"
              className="w-full flex items-center justify-center gap-2 py-4 px-6 bg-red-500/10 dark:bg-red-500/10 text-red-600 dark:text-red-400 rounded-2xl font-semibold border border-red-200 dark:border-red-900/30 active:scale-95 transition-all"
            >
              <span className="material-icons-round">logout</span>
              <span>Log Out</span>
            </Link>
            <p className="text-center text-[10px] text-slate-400 mt-6 uppercase tracking-[0.2em]">SmartLedger v2.4.0</p>
          </section>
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
          {/* Staff */}
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
            <span className="material-icons-outlined text-2xl group-hover:scale-110 transition-transform">people</span>
            <span className="text-[10px] font-medium">Staff</span>
          </Link>
          {/* Settings (Active) */}
          <Link href="/settings" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl group-hover:scale-110 transition-transform">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </Link>
        </div>
        <div className="h-6 w-full"></div>
      </nav>
    </div>
  );
}
