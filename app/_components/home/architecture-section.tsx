/* eslint-disable react/no-unescaped-entities */
// src/app/_components/home/architecture-section.tsx
import { Cpu, Shield, Network, Zap, Layers, Code } from "lucide-react"

export function ArchitectureSection() {
  const architectureLayers = [
    {
      layer: "Infrastructure Layer",
      title: "Backbone Engine OS",
      description: "Core operating system handling store deployment, scaling, and management.",
      icon: Cpu,
      features: ["Auto-scaling", "Multi-tenant Architecture", "Edge Computing", "CDN Integration"],
      color: "from-blue-600 to-blue-700"
    },
    {
      layer: "Security Layer",
      title: "Trust & Escrow System",
      description: "Built-in escrow protection ensuring safe transactions between buyers and sellers.",
      icon: Shield,
      features: ["Escrow Payments", "PCI DSS Compliance", "Fraud Detection", "Dispute Resolution"],
      color: "from-green-600 to-green-700"
    },
    {
      layer: "Payment Layer",
      title: "Pan-African Payment Rails",
      description: "Unified payment network across 54 African countries with multiple processors.",
      icon: Network,
      features: ["54 Countries", "Mobile Money", "Card Processing", "Bank Transfers"],
      color: "from-purple-600 to-purple-700"
    },
    {
      layer: "Integration Layer",
      title: "API-First Platform",
      description: "Comprehensive APIs and webhooks for custom integrations and automations.",
      icon: Code,
      features: ["REST APIs", "Webhooks", "SDKs", "Marketplace Integration"],
      color: "from-orange-600 to-orange-700"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/10 to-blue-700/10 text-blue-600 mb-4">
            <Layers className="h-4 w-4" />
            <span className="text-sm font-medium">Platform Architecture</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Operating System for
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700"> African E-commerce</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            CartWave isn't just another store builder. We're the backbone infrastructure powering Africa's digital commerce.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {architectureLayers.map((layer, index) => {
            const Icon = layer.icon
            return (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1" />
                <div className="relative p-6 rounded-2xl border border-gray-100 bg-white/50 backdrop-blur-sm">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${layer.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <div className="text-xs font-medium text-gray-500 mb-2">{layer.layer}</div>
                  <h3 className="text-xl font-bold mb-3">{layer.title}</h3>
                  <p className="text-gray-600 mb-6">{layer.description}</p>
                  
                  <ul className="space-y-2">
                    {layer.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm">
                        <Zap className="h-3 w-3 text-blue-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}