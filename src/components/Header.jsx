import { useState } from "react";
import { ShoppingCartIcon, UserIcon } from '@heroicons/react/24/outline';

export default function Header(){
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          {/* Left: Search */}
          <div className="flex-1 max-w-md">
            <input
              aria-label="Search perfumes"
              className="w-full border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring"
              placeholder="Search perfumes, attars, discovery sets..."
            />
          </div>

          {/* Logo center */}
          <div className="flex-shrink-0 mx-6">
            <a href="/" className="text-xl font-bold">YourLogo</a>
          </div>

          {/* Right: profile + cart */}
          <div className="flex items-center gap-4">
            <button aria-label="Profile" className="p-2 rounded-full hover:bg-gray-100">
              <UserIcon className="w-6 h-6" />
            </button>

            <button aria-label="Cart" className="relative p-2 rounded-full hover:bg-gray-100">
              <ShoppingCartIcon className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 text-xs bg-red-500 text-white rounded-full px-1">2</span>
            </button>
          </div>
        </div>

        {/* Second row: Nav links */}
        <nav className="flex gap-6 py-2 border-t">
          <div className="relative group">
            <button className="text-sm font-medium">Perfumes</button>
            {/* dropdown */}
            <div className="absolute left-0 mt-2 bg-white rounded shadow-md hidden group-hover:block">
              <a className="block px-4 py-2 text-sm">HIM</a>
              <a className="block px-4 py-2 text-sm">HER</a>
              <a className="block px-4 py-2 text-sm">UNISEX</a>
            </div>
          </div>
          <a className="text-sm">Premium Collection</a>
          <a className="text-sm">Discovery set</a>
          <a className="text-sm">Make my bundle</a>
          <a className="text-sm">Gifting</a>
          <a className="text-sm">Combos</a>
          <a className="text-sm">New arrivals</a>
          <a className="text-sm">Track my order</a>
        </nav>
      </div>
    </header>
  );
}
