'use client';

import { useState } from 'react';
import { Menu, X, Sprout } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <Sprout className="h-8 w-8 text-green-500" />
            <span className="text-xl font-bold text-gray-900">MicroZard</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/#analysis" className="text-gray-600 hover:text-green-500 transition-colors">
              Analysis
            </Link>
            <Link href="/pricing" className="text-gray-600 hover:text-green-500 transition-colors">
              Pricing
            </Link>
            <Link href="/#how-it-works" className="text-gray-600 hover:text-green-500 transition-colors">
              How it Works
            </Link>
            <Link href="/#testimonials" className="text-gray-600 hover:text-green-500 transition-colors">
              Testimonials
            </Link>
            <Link href="/#contact" className="text-gray-600 hover:text-green-500 transition-colors">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="text-gray-600 hover:text-green-500 transition-colors font-medium">
              Log in
            </Link>
            <Link href="/pricing" className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-medium transition-colors">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6 text-gray-600" />
            ) : (
              <Menu className="h-6 w-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <Link href="/#analysis" className="text-gray-600 hover:text-green-500 transition-colors">
                Analysis
              </Link>
              <Link href="/pricing" className="text-gray-600 hover:text-green-500 transition-colors">
                Pricing
              </Link>
              <Link href="/#how-it-works" className="text-gray-600 hover:text-green-500 transition-colors">
                How it Works
              </Link>
              <Link href="/#testimonials" className="text-gray-600 hover:text-green-500 transition-colors">
                Testimonials
              </Link>
              <Link href="/#contact" className="text-gray-600 hover:text-green-500 transition-colors">
                Contact
              </Link>
              <div className="flex items-center space-x-4 pt-2">
                <Link href="/login" className="text-gray-600 hover:text-green-500 transition-colors font-medium">
                  Log in
                </Link>
                <Link href="/pricing" className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg font-medium transition-colors">
                  Get Started
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
