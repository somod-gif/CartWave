// src/app/_components/home/pricing-section.tsx
"use client";

import { Button } from "@/app/_components/ui/button"
import { Check, Star, Zap, Users, Globe, Shield } from "lucide-react"
import { useState } from "react"

export function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')

  const plans = [
    {
      name: "Starter",
      description: "Perfect for new businesses",
      monthlyPrice: "$0",
      yearlyPrice: "$0",
      features: [
        "Up to 50 products",
        "Basic store customization",
        "Mobile money payments",
        "Email support",
        "Basic analytics",
        "2.9% + $0.30 transaction fee"
      ],
      cta: "Start Free",
      popular: false,
      color: "from-blue-600 to-blue-700"
    },
    {
      name: "Growth",
      description: "For growing businesses",
      monthlyPrice: "$29",
      yearlyPrice: "$290",
      features: [
        "Unlimited products",
        "Advanced customization",
        "All payment methods",
        "Priority support",
        "Advanced analytics",
        "2.5% transaction fee",
        "Escrow protection",
        "Multi-currency"
      ],
      cta: "Start Growing",
      popular: true,
      color: "from-purple-600 to-purple-700"
    },
    {
      name: "Scale",
      description: "For scaling businesses",
      monthlyPrice: "$99",
      yearlyPrice: "$990",
      features: [
        "Everything in Growth",
        "White-label solutions",
        "API access",
        "Dedicated account manager",
        "Custom integrations",
        "2.2% transaction fee",
        "Advanced security",
        "Team accounts"
      ],
      cta: "Contact Sales",
      popular: false,
      color: "from-green-600 to-green-700"
    }
  ]

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/10 to-blue-700/10 text-blue-600 mb-4">
            <Star className="h-4 w-4" />
            <span className="text-sm font-medium">Simple, Transparent Pricing</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pricing for
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700"> Every Stage</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Start free, grow with us. Pay only for what you need.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                billingCycle === 'monthly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                billingCycle === 'yearly'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div key={index} className="relative">
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap">
                  Most Popular
                </div>
              )}
              
              <div className={`h-full bg-white rounded-2xl border ${
                plan.popular 
                  ? 'border-purple-200 shadow-xl' 
                  : 'border-gray-200 shadow-lg'
              } p-8 flex flex-col`}>
                {/* Plan Header */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="flex items-baseline mb-2">
                    <span className="text-4xl md:text-5xl font-bold text-gray-900">
                      {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    <span className="text-gray-600 ml-2">
                      /{billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>
                  
                  {plan.monthlyPrice !== "$0" && billingCycle === 'yearly' && (
                    <p className="text-sm text-gray-600">
                      ${parseInt(plan.monthlyPrice.replace('$', '')) * 12 - parseInt(plan.yearlyPrice.replace('$', ''))} savings annually
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="flex-1 mb-8">
                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <Button
                  variant={plan.popular ? "wave" : "outline"}
                  size="lg"
                  className={`w-full ${
                    plan.popular 
                      ? `bg-gradient-to-r ${plan.color} border-0 text-white` 
                      : ''
                  }`}
                  showWaveIcon={plan.popular}
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise Pricing */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise Solutions</h3>
                <p className="text-gray-600 mb-6">
                  Need custom solutions for your business? We offer tailored enterprise packages 
                  with custom pricing, dedicated support, and advanced features.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium">Unlimited Team</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium">Custom Security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-purple-600" />
                    <span className="text-sm font-medium">Global Support</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-14 px-8"
                >
                  Contact Sales Team
                </Button>
                <p className="text-sm text-gray-600 mt-4">
                  Get a custom quote for your business needs
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-8">Common Questions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                question: "Is there really no setup fee?",
                answer: "Yes! You can start completely free with our Starter plan. No hidden fees or credit card required."
              },
              {
                question: "What payment methods do you support?",
                answer: "We support mobile money, cards, bank transfers, and USSD across 54 African countries."
              },
              {
                question: "Can I switch plans later?",
                answer: "Absolutely! You can upgrade or downgrade your plan at any time with no penalties."
              },
              {
                question: "How does the escrow system work?",
                answer: "Funds are held securely until delivery confirmation, protecting both buyers and sellers."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-2">{faq.question}</h4>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}