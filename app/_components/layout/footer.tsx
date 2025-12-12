// src/components/home/footer.tsx
"use client";

import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight, Globe, Shield } from "lucide-react"
import { Button } from "@/app/_components/ui/button"

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-white border-t">
      {/* Main Footer */}
      <div className="container px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-15 w-15 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 flex items-center justify-center">
                <img src="/logo.png" alt="" />
              </div>
              <div>
                <span className="text-2xl font-bold text-blue-600">CartWave</span>
                <div className="text-sm text-gray-500">The E-commerce Engine for African Businesses</div>
              </div>
            </div>
            
            <p className="text-gray-600 mb-6 max-w-md">
              Empowering African entrepreneurs with modern e-commerce solutions.
            </p>
            
            <div className="flex items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" 
                 className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                 className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                 className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-pink-100 hover:text-pink-600 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="h-9 w-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          {/* Platform Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><Link href="/features" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Features</Link></li>
              <li><Link href="/pricing" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Pricing</Link></li>
              <li><Link href="/templates" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Templates</Link></li>
              <li><Link href="/demo" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Live Demo</Link></li>
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                About Us</Link></li>
              <li><Link href="/blog" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Blog</Link></li>
              <li><Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Contact</Link></li>
              <li><Link href="/careers" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Careers</Link></li>
            </ul>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="grid sm:grid-cols-3 gap-4 mb-8 pt-8 border-t">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center">
              <Mail className="h-4 w-4 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">Email</div>
              <div className="text-xs text-gray-600">support@cartwave.africa</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-green-50 flex items-center justify-center">
              <Phone className="h-4 w-4 text-green-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">Phone</div>
              <div className="text-xs text-gray-600">+234 800 123 4567</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-purple-50 flex items-center justify-center">
              <MapPin className="h-4 w-4 text-purple-600" />
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900">Location</div>
              <div className="text-xs text-gray-600">Lagos, Nigeria</div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-600">
              © {currentYear} CartWave. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <Link href="/privacy" className="hover:text-blue-600 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-blue-600 transition-colors">Terms</Link>
              <Link href="/cookies" className="hover:text-blue-600 transition-colors">Cookies</Link>
            </div>
          </div>
          
          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-6 border-t">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Globe className="h-3 w-3" />
              <span>Available across Africa</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Shield className="h-3 w-3" />
              <span>Secure Payments</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}