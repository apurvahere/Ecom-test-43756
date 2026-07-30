import React, { useState } from 'react';
import { LuMenu, LuShoppingCart, LuX } from 'react-icons/lu';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 shadow-sm">
      <div className="mx-auto max-w-[1735px] px-4 sm:px-6 xl:px-8 2xl:px-0">
        <div className="flex h-16 justify-between items-center">
          <div className="flex items-center gap-2">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-indigo-600 tracking-tight">
                SecurityPro
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Products
            </Link>
            <Link
              to="#"
              className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Solutions
            </Link>
            <Link
              to="#"
              className="text-slate-600 hover:text-indigo-600 font-medium transition-colors"
            >
              Support
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              className="p-2 text-slate-600 hover:text-indigo-600 transition-colors"
              aria-label="Cart"
            >
              <LuShoppingCart className="h-6 w-6" />
            </button>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Sign In
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden gap-4">
            <button
              className="p-2 text-slate-600 hover:text-indigo-600 transition-colors"
              aria-label="Cart"
            >
              <LuShoppingCart className="h-6 w-6" />
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-slate-600 hover:text-indigo-600 transition-colors"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <LuX className="h-6 w-6" />
              ) : (
                <LuMenu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-4 space-y-1 shadow-lg absolute w-full">
          <Link
            to="/"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-md"
          >
            Products
          </Link>
          <Link
            to="#"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-md"
          >
            Solutions
          </Link>
          <Link
            to="#"
            className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 rounded-md"
          >
            Support
          </Link>
          <div className="mt-4 pt-4 border-t border-slate-200">
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
              Sign In
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
