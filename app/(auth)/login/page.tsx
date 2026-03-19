import React from 'react';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-white antialiased h-screen w-full overflow-hidden flex flex-col items-center justify-center relative">
      {/* Decorative Gradient Background Blur */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      {/* Mobile Container */}
      <div className="w-full h-full max-w-md mx-auto flex flex-col px-6 py-8 relative z-10">
        {/* Status Bar Area Placeholder (Safe Area Top) */}
        <div className="h-8 w-full"></div>
        
        {/* Header / Logo Section */}
        <div className="flex-1 flex flex-col justify-end pb-8">
          <div className="mb-6 self-start">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-primary/30">
              <span className="material-icons text-white text-2xl">qr_code_scanner</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
              SmartLedger
            </h1>
            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Sign in to manage your shop inventory and sales.
            </p>
          </div>
        </div>

        {/* Login Form Section */}
        <div className="w-full space-y-5">
          {/* Email Input */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 ml-1" htmlFor="email">
              Email Address
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons text-gray-400 group-focus-within:text-primary text-xl transition-colors">email</span>
              </div>
              <input 
                className="block w-full pl-10 pr-3 py-3.5 border-gray-300 dark:border-gray-700 bg-white dark:bg-surface-dark rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm" 
                id="email" 
                name="email" 
                placeholder="admin@shop.com" 
                type="email"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between ml-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300" htmlFor="password">
                Password
              </label>
              <a className="text-sm font-medium text-primary hover:text-primary-hover transition-colors" href="#">
                Forgot Password?
              </a>
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons text-gray-400 group-focus-within:text-primary text-xl transition-colors">lock</span>
              </div>
              <input 
                className="block w-full pl-10 pr-10 py-3.5 border-gray-300 dark:border-gray-700 bg-white dark:bg-surface-dark rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm" 
                id="password" 
                name="password" 
                placeholder="••••••••" 
                type="password"
              />
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer">
                <span className="material-icons text-gray-400 hover:text-gray-300 text-xl">visibility</span>
              </div>
            </div>
          </div>

          {/* Login Button */}
          <Link 
            href="/home"
            className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-primary/25 text-base font-semibold text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-surface-dark transition-all transform active:scale-[0.98] mt-6"
          >
            Log In
          </Link>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-background-light dark:bg-background-dark text-gray-500">Or continue with</span>
            </div>
          </div>

          {/* FaceID / Biometric Button */}
          <button className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 dark:border-gray-700 bg-white dark:bg-surface-dark rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors" type="button">
            <span className="material-icons mr-2 text-xl">face</span>
            Log in with Face ID
          </button>
        </div>

        {/* Bottom Sign Up Link */}
        <div className="flex-1 flex flex-col justify-end items-center pt-8 pb-4">
          <p className="text-center text-sm text-gray-600 dark:text-gray-400">
            Don't have an account? 
            <Link className="font-semibold text-primary hover:text-primary-hover transition-colors ml-1" href="/signup">
              Sign Up
            </Link>
          </p>
          {/* Safe Area Bottom Placeholder */}
          <div className="h-4 w-full"></div>
        </div>
      </div>
    </div>
  );
}