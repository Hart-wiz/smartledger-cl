'use client';

import React from 'react';
import Link from 'next/link';

export default function PasswordResetSuccessPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex flex-col pb-24">
      {/* iOS Status Bar Placeholder */}
      <div className="h-11 flex justify-between items-center px-6 w-full">
        <span className="text-sm font-semibold">9:41</span>
        <div className="flex items-center gap-1.5">
          <span className="material-icons text-base">signal_cellular_4_bar</span>
          <span className="material-icons text-base">wifi</span>
          <span className="material-icons text-base">battery_full</span>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="flex-1 flex flex-col items-center justify-center px-8 text-center max-w-lg mx-auto">
        {/* Animated Success Icon Wrapper */}
        <div className="relative mb-10">
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full scale-150"></div>
          {/* Success Icon */}
          <div className="relative flex items-center justify-center w-24 h-24 bg-green-500/10 rounded-full border-4 border-green-500/30">
            <span className="material-icons text-green-500 text-6xl">check_circle</span>
          </div>
        </div>

        {/* Success Message */}
        <div className="space-y-4 max-w-sm">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Password Successfully Reset
          </h1>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Marcus Chen’s login credentials have been updated. A notification has been sent to their email.
          </p>
        </div>

        {/* Details Card */}
        <div className="mt-10 w-full max-w-sm bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-800">
            <img 
              alt="Profile image" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAf676ErDK5iw2ZElNejt4YbZt1IuGRbIwGJNZHkA_SjEhtYxFuEbCFY6gsBNfvrLw9FvVZ9WOvM9gKA_u_idSzcyVFBb_mopRvo7zhyHWFq0Pq_caBJJB_sgMaQoXhcGCH5DrqW8ebkwwqe8KUIOZbLDcR9lDoaroFRFWcWyPQQohqmZDNCD7wK6g1ZBUbBx8cx2DYo9QlURdyw1H5k6BFj9MX5zNWj0UFMENJggvr61kwt8IHTLsLsXpJF3xD6YWv4V-4gSDB2GGS"
            />
          </div>
          <div className="text-left">
            <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">Marcus Chen</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Inventory Manager • ID: #SC-042</p>
          </div>
          <div className="ml-auto">
            <span className="material-icons text-primary text-xl">verified</span>
          </div>
        </div>
      </main>

      {/* Bottom Actions */}
      <footer className="p-8 pb-12 w-full max-w-sm mx-auto space-y-3">
        <Link 
          href="/staff/manage"
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-xl transition-colors shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
        >
          Back to Staff Management
        </Link>
        <button className="w-full bg-transparent border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold py-4 rounded-xl transition-colors flex items-center justify-center gap-2">
          <span className="material-icons text-xl">sms</span>
          Send New Credentials via SMS
        </button>
      </footer>

      {/* Home Indicator */}
      <div className="flex justify-center pb-2">
        <div className="w-32 h-1.5 bg-slate-400 dark:bg-slate-700 rounded-full"></div>
      </div>
    </div>
  );
}
