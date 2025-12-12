// src/app/_components/layout/navbar.tsx
"use client";

import { useState, useEffect } from 'react';
import { Menu, X, Waves, ArrowRight, TrendingUp, Users, Store, Phone, LogIn } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/app/_components/ui/button';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Simplified navigation items - only 4 pages
  const navigationItems = [
    { name: 'Features', href: '/features', icon: TrendingUp },
    { name: 'About', href: '/about', icon: Users },
    { name: 'Services', href: '/services', icon: Store },
    { name: 'Contact', href: '/contact', icon: Phone },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    return pathname === href || (href !== '/' && pathname?.startsWith(href));
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-100/50' 
        : 'bg-white/90 backdrop-blur-lg shadow-sm'
    }`}>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 hover:scale-105 transition-transform duration-300 group">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <img src="/logo.png" alt="CartWave Logo" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                  CartWave
                </span>
                <span className="text-xs text-gray-600 -mt-1 hidden sm:block">
                  E-commerce Backbone OS
                </span>
              </div>
            </Link>

            {/* Desktop Navigation - Only 4 items */}
            <div className="hidden lg:flex items-center space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-xl group ${
                      active 
                        ? 'text-blue-600 bg-blue-50' 
                        : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? 'text-blue-600' : 'text-blue-600/70'}`} />
                    {item.name}
                    {!active && (
                      <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-blue-700 group-hover:w-3/4 transition-all duration-300 rounded-full"></span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop CTA - Only Launch Store and Sign In */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/login"
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-blue-600 px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-all duration-200"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </Link>
              
              <Button
                variant="wave"
                size="lg"
                className="h-11 px-6 shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30"
                showWaveIcon
              >
                <Link href="/register" className="flex items-center">
                  Launch Your Store
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-gray-700 hover:text-blue-600 p-3 rounded-xl hover:bg-blue-50 transition-all duration-200"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-t border-gray-100/50 shadow-2xl animate-in">
          <div className="px-4 pt-6 pb-8 space-y-3">
            {/* Main Navigation Links - Only 4 items */}
            {navigationItems.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`w-full flex items-center gap-4 px-5 py-4 text-base font-medium transition-all duration-300 rounded-2xl ${
                    active 
                      ? 'text-blue-600 bg-blue-50' 
                      : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
                  }`}
                >
                  <div className={`p-2.5 rounded-xl ${
                    active 
                      ? 'bg-gradient-to-br from-blue-600/20 to-blue-700/20' 
                      : 'bg-gradient-to-br from-blue-600/10 to-blue-700/10'
                  }`}>
                    <Icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <span>{item.name}</span>
                  {active && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                  )}
                </Link>
              );
            })}
            
            {/* Authentication Links - Only Sign In and Launch Store */}
            <div className="pt-6 border-t border-gray-100/50 space-y-3">
              <Link
                href="/login"
                className="flex items-center justify-center gap-2 w-full px-5 py-4 text-base font-medium text-gray-700 hover:text-blue-600 rounded-2xl hover:bg-blue-50/80 transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                <LogIn className="h-5 w-5" />
                Sign In
              </Link>
              
              <Button
                variant="wave"
                size="lg"
                className="w-full h-14 text-base font-medium shadow-lg shadow-blue-600/20"
                showWaveIcon
                onClick={() => setIsOpen(false)}
              >
                <Link href="/register" className="flex items-center justify-center w-full">
                  Launch Your Store
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}