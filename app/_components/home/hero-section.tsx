/* eslint-disable react/no-unescaped-entities */
// src/app/_components/home/hero-section.tsx
import { Button } from "@/app/_components/ui/button";
import { Sparkles, Zap, Shield, Cpu, Globe, TrendingUp } from "lucide-react";

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-2 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 via-white to-white" />
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-blue-600/10 to-transparent rounded-full" />

      <div className="container relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left Column - Text Content */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/10 to-blue-700/10 text-blue-600 mb-6">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm font-medium">Launching in 2026</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                Building Africa's
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700 block">
                  Commerce Backbone
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-10 max-w-2xl">
                CartWave is the future of African e-commerce infrastructure.
                We're building the operating system with escrow protection and
                pan-African payment rails to power the next generation of
                businesses.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Button
                  variant="wave"
                  size="lg"
                  className="h-14 px-8 text-base"
                  showWaveIcon
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Join Waitlist
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-14 px-8 text-base"
                >
                  <Zap className="mr-2 h-5 w-5" />
                  View Platform Demo
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm text-gray-600">
                    Escrow Protection
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-600">
                    Pan-African Coverage
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span className="text-sm text-gray-600">
                    Bank-Grade Security
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Startup Stats */}
            <div className="flex-1">
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="absolute -top-3 -right-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Coming 2026
                </div>

                {/* Realistic Startup Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-xl border">
                    <div className="text-2xl font-bold text-blue-600">
                      Early Access
                    </div>
                    <div className="text-sm text-gray-600">
                      Join 500+ businesses
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-xl border">
                    <div className="text-2xl font-bold text-blue-600">54</div>
                    <div className="text-sm text-gray-600">Countries Ready</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-xl border">
                    <div className="text-2xl font-bold text-blue-600">$0</div>
                    <div className="text-sm text-gray-600">Setup Fee</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-xl border">
                    <div className="text-2xl font-bold text-blue-600">2.9%</div>
                    <div className="text-sm text-gray-600">Transaction Fee</div>
                  </div>
                </div>

                {/* Startup Benefits */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <Cpu className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium">
                        Founding Member Benefits
                      </div>
                      <div className="text-sm text-gray-600">
                        Lifetime discounts & priority support
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                      <Shield className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium">Beta Access</div>
                      <div className="text-sm text-gray-600">
                        Shape the platform with early feedback
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <Globe className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium">Pan-African Launch</div>
                      <div className="text-sm text-gray-600">
                        Launch across 54 countries simultaneously
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
