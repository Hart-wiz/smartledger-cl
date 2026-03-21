import React from 'react';
import Link from 'next/link';

export default function AddStockPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-100 font-display antialiased min-h-screen pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-5 py-4">
        <div className="flex items-center justify-between">
          <Link href="/stock" className="flex items-center text-primary font-medium hover:opacity-80 transition-opacity">
            <span className="material-icons-round mr-1">chevron_left</span>
            <span>Back</span>
          </Link>
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Add New Stock</h1>
          <div className="w-12"></div> 
        </div>
      </header>

      <main className="px-5 py-6 space-y-8 max-w-md mx-auto">
        {/* Product Image Section */}
        <section>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 ml-1 uppercase tracking-wider">Product Image</label>
          <div className="relative group">
            <div className="w-full h-48 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-surface-dark flex flex-col items-center justify-center gap-3 overflow-hidden cursor-pointer hover:border-primary transition-colors">
              <span className="material-icons-outlined text-4xl text-slate-400 group-hover:text-primary transition-colors">add_a_photo</span>
              <p className="text-xs text-slate-500 dark:text-slate-400">Tap to upload product image</p>
            </div>
          </div>
        </section>

        {/* Basic Info Section */}
        <section className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 ml-1 uppercase tracking-wider" htmlFor="product-name">Product Name</label>
            <input 
              className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-slate-400" 
              id="product-name" 
              placeholder="e.g. Organic Almond Milk" 
              type="text"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 ml-1 uppercase tracking-wider" htmlFor="category">Category</label>
            <div className="relative">
              <select className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all appearance-none" id="category">
                <option disabled selected value="">Select a category</option>
                <option value="dairy">Dairy & Eggs</option>
                <option value="produce">Produce</option>
                <option value="bakery">Bakery</option>
                <option value="beverages">Beverages</option>
              </select>
              <span className="material-icons-round absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 ml-1 uppercase tracking-wider" htmlFor="price">Price ($)</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-slate-400" 
                id="price" 
                placeholder="0.00" 
                step="0.01" 
                type="number"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 ml-1 uppercase tracking-wider" htmlFor="quantity">Initial Stock</label>
              <input 
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary focus:border-primary transition-all placeholder:text-slate-400" 
                id="quantity" 
                placeholder="0" 
                type="number"
              />
            </div>
          </div>
        </section>

        {/* QR Code Section */}
        <section className="bg-white dark:bg-surface-dark rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-icons-round text-primary text-lg">qr_code</span>
              QR Code Generation
            </h2>
            <span className="text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-1 rounded">ID: SKU-AUTO-GEN</span>
          </div>
          <div className="flex flex-col items-center justify-center py-6 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-xl mb-4">
            <div className="w-32 h-32 bg-slate-50 dark:bg-background-dark rounded-lg flex items-center justify-center opacity-40">
              <span className="material-icons-round text-6xl text-slate-300 dark:text-slate-600">qr_code_2</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-3 italic text-center px-4">Unique QR code will be generated automatically upon saving this item.</p>
          </div>
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative inline-flex items-center cursor-pointer">
              <input checked className="sr-only peer" type="checkbox" value=""/>
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
            </div>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary transition-colors">Print QR Code after saving</span>
          </label>
        </section>

        {/* Action Buttons */}
        <div className="pt-4 space-y-3">
          <Link 
            href="/stock/confirm"
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 transition-all active:scale-[0.98] flex items-center justify-center"
          >
            Add to Inventory
          </Link>
          <Link 
            href="/stock"
            className="w-full flex justify-center items-center bg-transparent text-slate-500 dark:text-slate-400 font-medium py-2 text-sm hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            Cancel
          </Link>
        </div>
      </main>

      {/* Bottom Navigation (Preserved for dashboard consistency) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 pb-safe pt-2 px-6 z-50">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <Link href="/home" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">dashboard</span>
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          <Link href="/stock" className="flex flex-col items-center gap-1 p-2 w-16 group text-primary">
            <span className="material-icons-round text-2xl">inventory_2</span>
            <span className="text-[10px] font-medium">Stock</span>
          </Link>
          <div className="relative -top-6">
            <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-lg shadow-primary/40 ring-4 ring-background-light dark:ring-background-dark">
              <span className="material-icons-round text-2xl">qr_code_scanner</span>
            </button>
          </div>
          <Link href="/staff" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">people</span>
            <span className="text-[10px] font-medium">Staff</span>
          </Link>
          <Link href="/settings" className="flex flex-col items-center gap-1 p-2 w-16 group text-slate-400">
            <span className="material-icons-outlined text-2xl">settings</span>
            <span className="text-[10px] font-medium">Settings</span>
          </Link>
        </div>
        <div className="h-6 w-full"></div>
      </nav>
    </div>
  );
}
