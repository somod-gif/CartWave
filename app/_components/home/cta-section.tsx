/* eslint-disable react/no-unescaped-entities */
// src/app/_components/home/cta-section.tsx
"use client";

import { Button } from "@/app/_components/ui/button"
import { Waves, Zap, CheckCircle } from "lucide-react"
import { useState } from "react"

export function CTASection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // In a real app, you would send this to your backend
      console.log("Early access signup:", email)
      setSubmitted(true)
      setEmail("")
      setTimeout(() => setSubmitted(false), 5000)
    }
  }

  return (
    <section id="early-access" className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 mb-6">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-medium">Limited Spots Available</span>
          </div>
          
          <Waves className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Be Among the First
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Join our exclusive early access program for 2026 launch. 
            Founding members get lifetime benefits and shape the platform.
          </p>

          {submitted ? (
            <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-6 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-3 mb-4">
                <CheckCircle className="h-8 w-8 text-green-300" />
                <h3 className="text-xl font-bold">You're on the list!</h3>
              </div>
              <p className="text-white/90">
                Thank you for joining our early access program. We'll contact you with 
                updates and beta access information.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
                <Button 
                  type="submit"
                  variant="wave" 
                  size="lg" 
                  className="h-12 bg-white text-blue-600 hover:bg-white/90 whitespace-nowrap"
                >
                  Join Early Access
                </Button>
              </div>
              
              <div className="flex items-center justify-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-300" />
                  <span className="opacity-90">Founding member benefits</span>
                </div>
                <div className="h-4 w-px bg-white/30"></div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-green-300" />
                  <span className="opacity-90">Priority beta access</span>
                </div>
              </div>
            </form>
          )}
          
          <p className="text-sm opacity-75 mt-8">
            Early access spots are limited to 500 businesses • No credit card required
          </p>
        </div>
      </div>
    </section>
  )
}