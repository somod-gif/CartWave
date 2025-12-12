// src/app/_components/home/pricing-section.tsx
"use client";

import { Button } from "@/app/_components/ui/button"
import { Check, Star, Zap, Users, Globe, Shield, Award } from "lucide-react"
import { useState } from "react"

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly')

  const plans = [
    {
      name: "Essential",
      tagline: "Perfect for getting started",
      monthlyPrice: "₦5,500",
      yearlyPrice: "₦55,000",
      features: [
        "15 products",
        "Free .shop domain",
        "Free SSL Certificate",
        "3 premium themes",
        "Digital products support",
        "Basic analytics dashboard",
        "Email support (48h)",
        "Paystack & Flutterwave",
        "Mobile responsive design",
        "Social media integration"
      ],
      cta: "Start Free Trial",
      popular: false,
    },
    {
      name: "Pro",
      tagline: "Most Popular for Growing Businesses",
      monthlyPrice: "₦14,500",
      yearlyPrice: "₦145,000",
      features: [
        "99 products",
        "Free .com domain",
        "Premium SSL Certificate",
        "5 premium themes",
        "Digital products & courses",
        "Advanced analytics dashboard",
        "Priority support (24h)",
        "All African payment methods",
        "Advanced fraud protection",
        "Discount & coupon system",
        "Staff accounts (2 users)",
        "Product video support",
        "Inventory management",
        "Sales reports"
      ],
      cta: "Get Started Now",
      popular: true,
    },
    {
      name: "Premium",
      tagline: "For High-Volume Businesses",
      monthlyPrice: "₦29,500",
      yearlyPrice: "₦295,000",
      features: [
        "Unlimited products",
        "Free .com domain",
        "Enterprise SSL Certificate",
        "7 premium themes + custom",
        "Digital products & courses",
        "Advanced fraud protection",
        "VIP phone support (6h)",
        "All African & global payments",
        "Staff accounts (5 users)",
        "Product video gallery",
        "White-label storefront",
        "API access",
        "Escrow integration",
        "Multi-currency support",
        "Custom checkout design",
        "Bulk product imports",
        "Advanced automation"
      ],
      cta: "Go Premium",
      popular: false,
    }
  ];

  // Calculate savings
  const calculateSavings = (plan: typeof plans[0]) => {
    const monthlyPrice = parseInt(plan.monthlyPrice.replace(/[₦$,]/g, ''));
    const yearlyPrice = parseInt(plan.yearlyPrice.replace(/[₦$,]/g, ''));
    const savings = monthlyPrice * 12 - yearlyPrice;
    const percentage = Math.round((savings / (monthlyPrice * 12)) * 100);
    return { amount: savings, percentage };
  }

  return (
    <section id="pricing" className="py-24 bg-gray-50">
      <div className="container">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 mb-6">
            <Star className="h-4 w-4" />
            <span className="text-sm font-medium">Professional Plans</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Premium Commerce
            <span className="text-blue-600 block">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional-grade e-commerce infrastructure designed for businesses that value quality and reliability.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-16">
          <div className="inline-flex items-center bg-white border border-gray-300 rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-8 py-3 rounded-md text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-8 py-3 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-medium">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
          {plans.map((plan, index) => {
            const savings = calculateSavings(plan);
            
            return (
              <div key={index} className="relative">
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap shadow-lg z-10 flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    Most Popular
                  </div>
                )}
                
                <div className={`h-full bg-white rounded-xl border ${
                  plan.popular 
                    ? 'border-blue-600 shadow-xl' 
                    : 'border-gray-300 shadow-lg'
                } p-8 flex flex-col transition-all duration-300 hover:shadow-2xl`}>
                  
                  {/* Plan Header */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                        <p className="text-gray-600 text-sm mt-1">{plan.tagline}</p>
                      </div>
                      {plan.popular && (
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <Zap className="h-4 w-4 text-blue-600" />
                        </div>
                      )}
                    </div>
                    
                    <div className="mb-2">
                      <div className="flex items-baseline">
                        <span className="text-4xl font-bold text-gray-900">
                          {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                        </span>
                        <span className="text-gray-600 ml-2">
                          /{billingCycle === 'monthly' ? 'month' : 'year'}
                        </span>
                      </div>
                      
                      {billingCycle === 'yearly' && savings.percentage > 0 && (
                        <div className="flex items-center gap-2 mt-3">
                          <span className="text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium">
                            Save ₦{savings.amount.toLocaleString()}
                          </span>
                          <span className="text-xs text-gray-500">
                            ({savings.percentage}% off monthly)
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex-1 mb-8">
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm">
                          <div className="flex-shrink-0 mt-0.5">
                            <Check className="h-4 w-4 text-blue-600 mr-3" />
                          </div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Button
                    variant={plan.popular ? "wave" : "outline"}
                    size="lg"
                    className={`w-full font-semibold py-6 ${
                      plan.popular 
                        ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                        : 'border-gray-300 hover:border-blue-600 text-gray-900 hover:bg-blue-50'
                    }`}
                    showWaveIcon={plan.popular}
                  >
                    {plan.cta}
                  </Button>
                  
                  {/* Additional Info */}
                  <p className="text-center text-xs text-gray-500 mt-4">
                    No setup fees • 14-day money back • Cancel anytime
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Value Proposition */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose CartWave?</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Premium features at competitive prices, designed for businesses that demand quality.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Enterprise Security</h4>
                <p className="text-sm text-gray-600">Bank-grade security and fraud protection included in all plans</p>
              </div>
              
              <div className="text-center p-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Pan-African Reach</h4>
                <p className="text-sm text-gray-600">Sell across 54 African countries with local payment methods</p>
              </div>
              
              <div className="text-center p-4">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Dedicated Support</h4>
                <p className="text-sm text-gray-600">Priority support from African e-commerce experts</p>
              </div>
            </div>
          </div>
        </div>

        {/* Enterprise Solutions */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold mb-4">Enterprise Solutions</h3>
                <p className="text-blue-100 mb-6">
                  Need custom solutions for multiple stores, franchises, or large teams? 
                  Our enterprise packages include volume discounts, dedicated support, 
                  and custom feature development.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                      <Users className="h-4 w-4" />
                    </div>
                    <span>Unlimited staff accounts</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                      <Shield className="h-4 w-4" />
                    </div>
                    <span>Custom security compliance</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center">
                      <Zap className="h-4 w-4" />
                    </div>
                    <span>Dedicated account manager</span>
                  </div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 mb-6">
                  <div className="text-2xl font-bold mb-2">Volume Discounts</div>
                  <div className="text-blue-100">Starting at 50+ stores</div>
                  <div className="text-sm text-blue-200 mt-4">Custom pricing based on your needs</div>
                </div>
                
                <Button
                  variant="wave"
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold"
                >
                  Contact Enterprise Sales
                </Button>
                <p className="text-sm text-blue-200 mt-4">
                  Get a custom quote within 24 hours
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-10 text-gray-900">Common Questions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "Is there a setup fee?",
                answer: "No, there are no setup fees for any of our plans. You only pay the monthly or yearly subscription fee."
              },
              {
                question: "Can I change my plan later?",
                answer: "Yes, you can upgrade or downgrade your plan at any time. The change takes effect immediately and is prorated."
              },
              {
                question: "What's included in the free trial?",
                answer: "The 14-day free trial includes access to all features of your chosen plan. No credit card required to start."
              },
              {
                question: "Do you offer refunds?",
                answer: "Yes, we offer a 14-day money-back guarantee on all annual plans if you're not satisfied with our service."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 hover:border-blue-200 transition-colors">
                <h4 className="font-semibold text-gray-900 mb-3">{faq.question}</h4>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Button
              variant="outline"
              className="border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              View All FAQs
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}