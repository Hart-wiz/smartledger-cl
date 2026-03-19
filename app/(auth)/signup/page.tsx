'use client';

import React from 'react';
import Link from 'next/link';

export default function SignUpPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased h-screen overflow-hidden flex flex-col items-center justify-center selection:bg-primary selection:text-white relative">
      {/* iOS Status Bar Placeholder (Visual only) */}
      <div className="fixed top-0 w-full h-12 z-50 flex items-center justify-between px-6 text-sm font-medium text-white pointer-events-none">
        <span>9:41</span>
        <div className="flex gap-1.5 items-center">
          <span className="material-icons text-base">signal_cellular_alt</span>
          <span className="material-icons text-base">wifi</span>
          <span className="material-icons text-lg">battery_full</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="w-full h-full max-w-md mx-auto relative flex flex-col">
        {/* Header Section */}
        <div className="px-6 pt-16 pb-6 flex-none">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center shadow-lg shadow-primary/30">
              <span className="material-icons text-white text-2xl">qr_code_scanner</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">SmartLedger</h1>
          </div>
          <p className="text-slate-400 text-base text-balance">Create your business account to start managing staff and inventory.</p>
        </div>

        {/* Scrollable Form Area */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-6 pb-24">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {/* Full Name */}
            <div className="group">
              <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-slate-400 group-focus-within:text-primary transition-colors text-xl">person</span>
                </div>
                <input 
                  className="block w-full pl-11 pr-4 py-3.5 bg-surface-dark border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                  placeholder="John Doe" 
                  type="text"
                />
              </div>
            </div>

            {/* Business Name */}
            <div className="group">
              <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Business Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-slate-400 group-focus-within:text-primary transition-colors text-xl">storefront</span>
                </div>
                <input 
                  className="block w-full pl-11 pr-4 py-3.5 bg-surface-dark border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                  placeholder="Doe's General Store" 
                  type="text"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="group">
              <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-slate-400 group-focus-within:text-primary transition-colors text-xl">email</span>
                </div>
                <input 
                  className="block w-full pl-11 pr-4 py-3.5 bg-surface-dark border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                  placeholder="name@business.com" 
                  type="email"
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="group">
              <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Phone Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-slate-400 group-focus-within:text-primary transition-colors text-xl">smartphone</span>
                </div>
                <input 
                  className="block w-full pl-11 pr-4 py-3.5 bg-surface-dark border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                  placeholder="+1 (555) 000-0000" 
                  type="tel"
                />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label className="block text-sm font-medium text-slate-400 mb-1.5 ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <span className="material-icons-outlined text-slate-400 group-focus-within:text-primary transition-colors text-xl">lock</span>
                </div>
                <input 
                  className="block w-full pl-11 pr-12 py-3.5 bg-surface-dark border border-gray-700/50 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200" 
                  placeholder="Create a strong password" 
                  type="password"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                  <span className="material-icons-outlined text-gray-500 hover:text-white transition-colors text-xl">visibility_off</span>
                </div>
              </div>
              <div className="mt-2 flex gap-1">
                <div className="h-1 flex-1 rounded-full bg-green-500"></div>
                <div className="h-1 flex-1 rounded-full bg-green-500"></div>
                <div className="h-1 flex-1 rounded-full bg-green-500"></div>
                <div className="h-1 flex-1 rounded-full bg-gray-700"></div>
              </div>
              <p className="text-xs text-slate-400 mt-1 ml-1">Strength: Good</p>
            </div>

            {/* Terms Checkbox */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center pt-0.5">
                  <input className="peer sr-only" type="checkbox"/>
                  <div className="h-5 w-5 rounded border border-gray-600 bg-surface-dark peer-checked:bg-primary peer-checked:border-primary transition-all flex items-center justify-center">
                    <span className="material-icons text-white text-sm opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
                  </div>
                </div>
                <span className="text-sm text-slate-400 leading-tight group-hover:text-gray-300 transition-colors">
                  I agree to the <a className="text-primary hover:text-blue-400 font-medium hover:underline" href="#">Terms & Conditions</a> and <a className="text-primary hover:text-blue-400 font-medium hover:underline" href="#">Privacy Policy</a>.
                </span>
              </label>
            </div>
          </form>
        </div>

        {/* Sticky Bottom Action Area */}
        <div className="absolute bottom-0 left-0 w-full p-6 bg-surface-dark/70 backdrop-blur-xl border-t border-gray-800/50 z-10">
          <Link 
            href="/home"
            className="w-full bg-primary hover:bg-primary-dark active:scale-[0.98] transition-all duration-200 text-white font-semibold py-4 rounded-xl shadow-lg shadow-primary/25 flex items-center justify-center gap-2 group"
          >
            <span>Create Account</span>
            <span className="material-icons text-sm group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
          </Link>
          <p className="text-center mt-4 text-sm text-slate-400">
            Already have an account? <Link className="text-primary font-semibold hover:text-blue-400 transition-colors ml-1" href="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}