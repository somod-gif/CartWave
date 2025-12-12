// src/app/services/page.tsx
"use client";

import { Button } from "@/app/_components/ui/button"
import { ArrowRight, Sparkles, CheckCircle, Store, ShoppingBag, Truck, CreditCard, BarChart, Users, Headphones, Shield, Globe, Zap, Target, Building, Palette, Package, Smartphone, DollarSign } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

// Services data
const services = [
  {
    icon: Store,
    title: "Online Store Creation",
    description: "Get a professional online store setup in under 30 minutes",
    color: "bg-blue-500",
    features: [
      "Custom domain setup",
      "Professional theme selection",
      "Mobile-responsive design",
      "SEO optimization",
      "Brand customization"
    ],
    pricing: "From ₦2,500/month"
  },
  {
    icon: ShoppingBag,
    title: "Product Management",
    description: "Complete product catalog setup and organization",
    color: "bg-green-500",
    features: [
      "Bulk product upload",
      "Category organization",
      "Variant setup",
      "Inventory management",
      "Product descriptions"
    ],
    pricing: "Included with all plans"
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    description: "Set up African payment methods for your store",
    color: "bg-emerald-500",
    features: [
      "Paystack & Flutterwave",
      "Mobile money setup",
      "Multi-currency support",
      "Escrow protection",
      "Payment analytics"
    ],
    pricing: "Included with all plans"
  },
  {
    icon: Truck,
    title: "Delivery & Logistics",
    description: "Connect with local delivery partners across Africa",
    color: "bg-orange-500",
    features: [
      "Carrier integration",
      "Shipping rate setup",
      "Delivery zones",
      "Tracking setup",
      "Pickup locations"
    ],
    pricing: "From ₦1,500/month"
  },
  {
    icon: BarChart,
    title: "Business Analytics",
    description: "Complete dashboard setup with sales tracking",
    color: "bg-purple-500",
    features: [
      "Sales dashboard",
      "Customer analytics",
      "Inventory reports",
      "Performance tracking",
      "Export setup"
    ],
    pricing: "Included with Pro plan"
  },
  {
    icon: Users,
    title: "Team Management",
    description: "Multi-user access and role management",
    color: "bg-indigo-500",
    features: [
      "Staff account setup",
      "Role permissions",
      "Access control",
      "Activity monitoring",
      "Team collaboration"
    ],
    pricing: "From ₦3,000/month"
  }
];

// Premium Services
const premiumServices = [
  {
    icon: Building,
    title: "Enterprise Setup",
    description: "Custom store setup for large businesses",
    price: "Custom Pricing",
    features: ["Multiple stores", "Custom integrations", "Dedicated support"]
  },
  {
    icon: Headphones,
    title: "Priority Support",
    description: "24/7 priority support and consultation",
    price: "₦15,000/month",
    features: ["Direct phone line", "Email priority", "Monthly reviews"]
  },
  {
    icon: Shield,
    title: "Advanced Security",
    description: "Enhanced security and compliance setup",
    price: "₦8,000/month",
    features: ["Security audit", "Compliance setup", "Backup solutions"]
  }
];

// Process Steps
const processSteps = [
  {
    step: "01",
    title: "Consultation",
    description: "We understand your business needs and goals",
    icon: Users
  },
  {
    step: "02",
    title: "Setup",
    description: "Configure your store with your branding and products",
    icon: Palette
  },
  {
    step: "03",
    title: "Training",
    description: "Learn how to manage and grow your store",
    icon: Target
  },
  {
    step: "04",
    title: "Launch",
    description: "Go live with support for your first customers",
    icon: Zap
  }
];

// Service Card Component
const ServiceCard = ({ service, index }: { service: typeof services[0]; index: number }) => {
  const Icon = service.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-xl border border-gray-200 p-6 hover:border-blue-300 hover:shadow-lg transition-all duration-300 h-full"
    >
      <div className={`${service.color} h-12 w-12 rounded-lg flex items-center justify-center mb-4`}>
        <Icon className="h-6 w-6 text-white" />
      </div>
      
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
      <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
      
      <ul className="space-y-2 mb-6">
        {service.features.map((feature, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <div className="pt-4 border-t">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-sm font-medium text-gray-900">{service.pricing}</div>
            <div className="text-xs text-gray-500">Monthly subscription</div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            Learn More
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

// Process Step Component
const ProcessStep = ({ step, index }: { step: typeof processSteps[0]; index: number }) => {
  const Icon = step.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="flex items-start gap-4"
    >
      <div className="flex-shrink-0">
        <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
          <span className="text-blue-600 font-bold">{step.step}</span>
        </div>
        {index < processSteps.length - 1 && (
          <div className="h-12 w-0.5 bg-blue-100 mx-auto"></div>
        )}
      </div>
      
      <div className="pb-8">
        <div className="flex items-center gap-2 mb-2">
          <Icon className="h-5 w-5 text-blue-600" />
          <h4 className="font-semibold text-gray-900">{step.title}</h4>
        </div>
        <p className="text-gray-600 text-sm">{step.description}</p>
      </div>
    </motion.div>
  );
};

// Main Services Page
export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,transparent)]" />
        
        <div className="container px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 mb-6">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">Professional Services</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Complete E-commerce
                <span className="text-blue-600 block">Services for Africa</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-10">
                From store setup to growth optimization—we provide everything you need 
                to build and scale your online business in Africa.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="wave"
                  size="lg"
                  className="gap-2 group"
                  showWaveIcon
                >
                  Get Started Today
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  Schedule Consultation
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to launch and grow your online store
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {services.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 bg-blue-50">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple 4-step process to get your store online
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {processSteps.map((step, index) => (
              <ProcessStep key={index} step={step} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Premium Services */}
      <section className="py-12">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Premium Add-ons
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Additional services for growing businesses
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {premiumServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-xl border-2 border-blue-200 p-6 text-center"
                >
                  <div className="bg-blue-50 h-12 w-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
                  
                  <div className="mb-6">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{service.price}</div>
                    <div className="text-xs text-gray-500">Monthly or annual</div>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="text-sm text-gray-700">✓ {feature}</li>
                    ))}
                  </ul>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    Add to Plan
                  </Button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "500+", label: "Stores Created", icon: Store },
              { value: "54", label: "African Countries", icon: Globe },
              { value: "98%", label: "Client Satisfaction", icon: CheckCircle },
              { value: "24/7", label: "Support Available", icon: Headphones }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-blue-100">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Ready to Launch Your Store?
            </h2>
            <p className="text-lg text-gray-600 mb-10">
              Let our team of African e-commerce experts help you build and grow your online business.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="wave"
                size="lg"
                className="h-14 px-10 gap-2"
                showWaveIcon
              >
                <Store className="h-5 w-5" />
                Start Your Project
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-14 px-10 border-blue-600 text-blue-600 hover:bg-blue-50"
              >
                <Headphones className="h-5 w-5 mr-2" />
                Book Free Consultation
              </Button>
            </div>
            
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">No Setup Fees</div>
                <div className="text-xs text-gray-500">Pay only for services you need</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">30-Day Support</div>
                <div className="text-xs text-gray-500">Free support after setup</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-medium text-gray-900">Money-Back Guarantee</div>
                <div className="text-xs text-gray-500">14-day satisfaction guarantee</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}