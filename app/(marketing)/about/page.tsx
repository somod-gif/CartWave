/* eslint-disable react/no-unescaped-entities */
// src/app/about/page.tsx
"use client";

import { Button } from "@/app/_components/ui/button"
import { ArrowRight, Sparkles, Target, Eye, Zap, Shield, Globe, Rocket, Users, CheckCircle, Building, Cpu, BarChart, CreditCard, Truck, Store, ShoppingBag, Package } from "lucide-react"
import { motion } from "framer-motion"

// Mission & Vision cards
const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To provide the technology that powers digital commerce across Africa—fast, reliable, and affordable for every business.",
    color: "bg-blue-500"
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "A future where any business in Africa can build and scale world-class online stores without technical barriers.",
    color: "bg-purple-500"
  },
  {
    icon: Users,
    title: "Our Promise",
    description: "Enterprise-grade e-commerce tools made accessible and affordable for African entrepreneurs.",
    color: "bg-emerald-500"
  }
];

// What We Offer
const offerings = [
  {
    icon: Store,
    title: "Complete Store Platform",
    description: "Everything you need to create, manage, and grow your online store—no technical skills required.",
    features: ["Drag-and-drop builder", "Professional themes", "Mobile optimized"]
  },
  {
    icon: CreditCard,
    title: "African Payment Solutions",
    description: "Accept payments across Africa with local methods like mobile money, cards, and bank transfers.",
    features: ["Paystack & Flutterwave", "Mobile money support", "Multi-currency"]
  },
  {
    icon: Truck,
    title: "Delivery & Logistics",
    description: "Integrated delivery partners and smart shipping tools built for African markets.",
    features: ["Local carriers", "Auto rate calculation", "Live tracking"]
  },
  {
    icon: BarChart,
    title: "Business Analytics",
    description: "Understand your sales, customers, and performance with easy-to-use dashboards.",
    features: ["Sales reports", "Customer insights", "Inventory tracking"]
  }
];

// Why Choose Us
const differentiators = [
  {
    title: "Built for African Business",
    description: "Designed specifically for African payment methods, logistics, and customer behavior.",
    icon: Globe
  },
  {
    title: "No Coding Required",
    description: "Create a professional online store in minutes with our easy-to-use tools.",
    icon: CheckCircle
  },
  {
    title: "Affordable & Transparent",
    description: "Premium features at prices that make sense for growing African businesses.",
    icon: ShoppingBag
  },
  {
    title: "Local Support Team",
    description: "Get help from experts who understand African e-commerce challenges.",
    icon: Users
  }
];

// Features Highlight
const features = [
  { icon: Zap, label: "Fast Setup", description: "Launch your store in minutes" },
  { icon: Shield, label: "Secure Platform", description: "Bank-level security for your business" },
  { icon: Package, label: "Product Management", description: "Unlimited products & variants" },
  { icon: Cpu, label: "Reliable Hosting", description: "99.9% uptime guarantee" }
];

// Team (simplified for business focus)
const team = [
  { name: "E-commerce Experts", role: "Store setup & growth", color: "bg-blue-100" },
  { name: "Support Team", role: "Customer success", color: "bg-green-100" },
  { name: "Payment Partners", role: "African payments", color: "bg-purple-100" },
  { name: "Logistics Network", role: "Delivery across Africa", color: "bg-orange-100" }
];

// Value Card Component
const ValueCard = ({ value, index }: { value: typeof values[0]; index: number }) => {
  const Icon = value.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300"
    >
      <div className={`${value.color} h-12 w-12 rounded-lg flex items-center justify-center mb-4`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h3>
      <p className="text-gray-600">{value.description}</p>
    </motion.div>
  );
};

// Offering Card Component
const OfferingCard = ({ offering, index }: { offering: typeof offerings[0]; index: number }) => {
  const Icon = offering.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{offering.title}</h3>
          <p className="text-gray-600 mb-4">{offering.description}</p>
          <ul className="space-y-2">
            {offering.features.map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                <CheckCircle className="h-4 w-4 text-green-500" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

// Main About Page
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-blue-50 [mask-image:linear-gradient(0deg,white,transparent)]" />
        
        <div className="container relative">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 mb-6">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">The E-commerce Platform for Africa</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Powering African
                <span className="text-blue-600 block">Business Online</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
                CartWave is an e-commerce platform designed to help African businesses create beautiful 
                online stores, accept payments, and grow sales—no technical skills needed.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="wave"
                  size="lg"
                  className="gap-2 group"
                  showWaveIcon
                >
                  Create Your Store
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  View Features
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {values.map((value, index) => (
              <ValueCard key={index} value={value} index={index} />
            ))}
          </div>

          {/* What We Offer */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Everything You Need to Sell Online
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                A complete e-commerce solution designed for African entrepreneurs
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {offerings.map((offering, index) => (
                <OfferingCard key={index} offering={offering} index={index} />
              ))}
            </div>
          </div>

          {/* Features Highlight */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="text-center"
                    >
                      <div className="bg-white h-12 w-12 rounded-lg flex items-center justify-center mx-auto mb-3 shadow-sm">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="font-semibold text-gray-900 mb-1">{feature.label}</div>
                      <div className="text-sm text-gray-600">{feature.description}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Why African Businesses Choose CartWave
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
                Traditional e-commerce platforms weren't built for Africa's unique needs.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {differentiators.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-xl border border-gray-200 p-6 text-center"
                  >
                    <div className="bg-blue-50 h-12 w-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* African Focus */}
          <div className="mb-16">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">
                  Built for Africa's Commerce Landscape
                </h2>
                <p className="text-blue-100 mb-8 text-lg">
                  We understand the unique challenges of selling online in Africa—from payment methods 
                  to delivery logistics. CartWave is designed to work the way African businesses work.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { icon: Globe, label: "54 Countries", description: "Sell across Africa" },
                    { icon: CreditCard, label: "Local Payments", description: "Mobile money & cards" },
                    { icon: Truck, label: "Delivery Partners", description: "Integrated logistics" },
                    { icon: Shield, label: "Local Support", description: "African business hours" }
                  ].map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <div key={index} className="text-center">
                        <div className="bg-white/20 h-12 w-12 rounded-lg flex items-center justify-center mx-auto mb-3">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="font-medium mb-1">{item.label}</div>
                        <div className="text-sm text-blue-200">{item.description}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Our Network */}
          <div className="mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Your E-commerce Partner in Africa
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We work with trusted partners to give you the best tools for success
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`${member.color} rounded-xl p-6 text-center`}
                >
                  <div className="text-lg font-semibold text-gray-900 mb-2">{member.name}</div>
                  <div className="text-sm text-gray-600">{member.role}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Ready to Start Your Online Store?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
              Join thousands of African businesses already selling with CartWave.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="wave"
                size="lg"
                className="h-14 px-10 gap-2"
                showWaveIcon
              >
                <Building className="h-5 w-5" />
                Start 14-Day Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-14 px-10 border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Book a Free Consultation
              </Button>
            </div>
            
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">No Setup Fees</div>
                <div className="text-xs text-gray-500">Start completely free</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">No Coding Required</div>
                <div className="text-xs text-gray-500">Drag-and-drop builder</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">African Support</div>
                <div className="text-xs text-gray-500">Local experts available</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}