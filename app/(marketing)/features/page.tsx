/* eslint-disable react/no-unescaped-entities */
// src/app/features/page.tsx
"use client";

import { Button } from "@/app/_components/ui/button"
import { ArrowRight, Sparkles, CheckCircle, Store, Building, Zap, Shield, Globe, CreditCard, Truck, Package, ShoppingCart, Layout, Megaphone, BarChart, Users, Headphones, Cloud, Palette, FileText, Bell, Eye, Tag, Smartphone } from "lucide-react"
import { motion } from "framer-motion"

// Feature categories - simplified for business owners
const featureCategories = [
  {
    icon: Layout,
    title: "Store Builder",
    description: "Create beautiful stores in minutes, no coding needed",
    color: "bg-blue-500",
    features: [
      "Drag-and-drop builder",
      "Pre-designed themes",
      "Custom fonts & colors",
      "Mobile-responsive design",
      "Real-time preview"
    ]
  },
  {
    icon: Package,
    title: "Product Management",
    description: "Manage your catalog with ease",
    color: "bg-green-500",
    features: [
      "Unlimited products",
      "Variants (size, color)",
      "Bulk upload",
      "Inventory tracking",
      "Low-stock alerts"
    ]
  },
  {
    icon: ShoppingCart,
    title: "Orders & Fulfillment",
    description: "Track orders from checkout to delivery",
    color: "bg-orange-500",
    features: [
      "Order dashboard",
      "Auto delivery fees",
      "Export orders",
      "WhatsApp notifications",
      "Refund management"
    ]
  },
  {
    icon: Truck,
    title: "Delivery & Logistics",
    description: "Built-in delivery across Africa",
    color: "bg-purple-500",
    features: [
      "Local delivery partners",
      "Auto shipping rates",
      "In-store pickup",
      "Live tracking",
      "Delivery zones"
    ]
  },
  {
    icon: CreditCard,
    title: "African Payments",
    description: "Accept payments anywhere in Africa",
    color: "bg-emerald-500",
    features: [
      "Paystack & Flutterwave",
      "Mobile money",
      "Multi-currency",
      "Escrow protection",
      "Instant settlements"
    ]
  },
  {
    icon: Cloud,
    title: "Hosting & Domains",
    description: "Your store, your domain",
    color: "bg-cyan-500",
    features: [
      "Free .shop domain",
      "Custom domains",
      "Free SSL security",
      "99.9% uptime",
      "Fast loading"
    ]
  },
  {
    icon: Megaphone,
    title: "Marketing Tools",
    description: "Grow your business with built-in marketing",
    color: "bg-pink-500",
    features: [
      "Discount codes",
      "Flash sales",
      "WhatsApp marketing",
      "SEO optimization",
      "Social sharing"
    ]
  },
  {
    icon: BarChart,
    title: "Business Analytics",
    description: "Make data-driven decisions",
    color: "bg-amber-500",
    features: [
      "Sales dashboard",
      "Customer insights",
      "Product performance",
      "Revenue reports",
      "Export analytics"
    ]
  }
];

// Business Benefits
const businessBenefits = [
  {
    icon: CheckCircle,
    title: "No Coding Required",
    description: "Build your store visually with our drag-and-drop tools",
    color: "bg-blue-100 text-blue-600"
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Perfect for African customers who shop on phones",
    color: "bg-green-100 text-green-600"
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Bank-level security and 99.9% uptime guarantee",
    color: "bg-red-100 text-red-600"
  },
  {
    icon: Users,
    title: "African Support",
    description: "Get help from experts who understand your market",
    color: "bg-purple-100 text-purple-600"
  }
];

// Feature Card Component
const FeatureCard = ({ category, index }: { category: typeof featureCategories[0]; index: number }) => {
  const Icon = category.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300 h-full"
    >
      <div className={`${category.color} h-12 w-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.title}</h3>
      <p className="text-sm text-gray-600 mb-3">{category.description}</p>
      
      <ul className="space-y-2">
        {category.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

// Benefit Card
const BenefitCard = ({ benefit, index }: { benefit: typeof businessBenefits[0]; index: number }) => {
  const Icon = benefit.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex items-center gap-4 bg-white p-4 rounded-lg border border-gray-200"
    >
      <div className={`${benefit.color.split(' ')[0]} p-2 rounded-lg`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h4 className="font-semibold text-gray-900">{benefit.title}</h4>
        <p className="text-sm text-gray-600">{benefit.description}</p>
      </div>
    </motion.div>
  );
};

// Stats Component
const Stats = () => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
    {[
      { value: "8", label: "Core Features", icon: Layout },
      { value: "54", label: "African Countries", icon: Globe },
      { value: "99.9%", label: "Uptime", icon: Shield },
      { value: "0", label: "Coding Required", icon: CheckCircle }
    ].map((stat, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-blue-100 text-center"
      >
        <div className="text-2xl font-bold text-blue-600 mb-1">{stat.value}</div>
        <div className="text-sm text-gray-600">{stat.label}</div>
      </motion.div>
    ))}
  </div>
);

// Main Features Page
export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero */}
      <div className="container pt-24 pb-16">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 mb-6">
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-medium">Everything in One Platform</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Sell Online in Africa
              <span className="text-blue-600 block">Without the Complexity</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-10">
              CartWave gives African business owners everything needed to create, 
              manage, and grow an online store—no technical skills required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button
                variant="wave"
                size="lg"
                className="gap-2 group"
                showWaveIcon
              >
                Start Your Store
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                Watch Demo Video
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Business Benefits */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {businessBenefits.map((benefit, index) => (
              <BenefitCard key={index} benefit={benefit} index={index} />
            ))}
          </div>
        </div>

        {/* Stats */}
        <Stats />

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {featureCategories.map((category, index) => (
            <FeatureCard key={index} category={category} index={index} />
          ))}
        </div>

        {/* Comparison Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-12">
          <h3 className="text-xl font-bold text-center mb-6 text-gray-900">
            Why CartWave is Better for African Businesses
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Local Payments</h4>
              <p className="text-sm text-gray-600">
                Accept mobile money and local cards that competitors don't support
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">African Logistics</h4>
              <p className="text-sm text-gray-600">
                Delivery partners that actually work across African countries
              </p>
            </div>
            
            <div className="text-center p-4">
              <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
                <Tag className="h-6 w-6 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">African Pricing</h4>
              <p className="text-sm text-gray-600">
                60% cheaper than international platforms with better local features
              </p>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Start Selling Online Today
          </h2>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of African business owners who trust CartWave to power their online stores.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="wave"
              size="lg"
              className="bg-white text-blue-600 hover:bg-gray-100 gap-2"
              showWaveIcon
            >
              <Store className="h-5 w-5" />
              Start 14-Day Free Trial
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="bg-transparent border-white text-white hover:bg-white/10"
            >
              <Building className="h-5 w-5 mr-2" />
              Book Free Setup Call
            </Button>
          </div>
          
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-blue-200">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>No technical skills needed</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              <span>African support team</span>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}