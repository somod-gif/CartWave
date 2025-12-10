/* eslint-disable react/no-unescaped-entities */
// src/app/_components/home/escrow-section.tsx
import { Shield, Lock, CheckCircle, DollarSign, Clock, AlertCircle } from "lucide-react"
import { Button } from "@/app/_components/ui/button"

export function EscrowSection() {
  const escrowSteps = [
    {
      step: "1",
      title: "Buyer Places Order",
      description: "Customer makes payment into secure CartWave escrow account",
      icon: DollarSign,
      color: "from-blue-500 to-blue-600"
    },
    {
      step: "2",
      title: "Funds Secured",
      description: "Payment held securely until order is confirmed delivered",
      icon: Lock,
      color: "from-green-500 to-green-600"
    },
    {
      step: "3",
      title: "Seller Ships",
      description: "Seller fulfills order with tracking and delivery confirmation",
      icon: Clock,
      color: "from-purple-500 to-purple-600"
    },
    {
      step: "4",
      title: "Buyer Confirms",
      description: "Buyer confirms receipt and satisfaction with purchase",
      icon: CheckCircle,
      color: "from-orange-500 to-orange-600"
    },
    {
      step: "5",
      title: "Funds Released",
      description: "Escrow releases payment to seller, minus platform fees",
      icon: Shield,
      color: "from-green-600 to-green-700"
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-green-600/10 to-green-700/10 text-green-600 mb-4">
              <Shield className="h-4 w-4" />
              <span className="text-sm font-medium">Escrow Protection</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Built-in
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-700"> Trust & Safety</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8">
              CartWave's escrow system ensures safe transactions for both buyers and sellers across Africa. 
              Funds are protected until goods are delivered and confirmed satisfactory.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Buyer Protection</h4>
                  <p className="text-sm text-gray-600">Get refunds if items aren't delivered or don't match description</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Seller Security</h4>
                  <p className="text-sm text-gray-600">Guaranteed payment upon successful order delivery</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="h-6 w-6 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-4 w-4 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Dispute Resolution</h4>
                  <p className="text-sm text-gray-600">Fair mediation process for transaction disputes</p>
                </div>
              </div>
            </div>
            
            <Button variant="wave" size="lg" className="bg-gradient-to-r from-green-600 to-green-700">
              <Shield className="mr-2 h-5 w-5" />
              Learn About Escrow
            </Button>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-600/5 to-blue-600/5 rounded-3xl" />
            <div className="relative space-y-4">
              {escrowSteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="text-xs font-medium text-gray-500">Step {step.step}</div>
                        <div className="h-1 w-1 rounded-full bg-gray-300"></div>
                        <div className="text-sm font-medium text-gray-700">{step.title}</div>
                      </div>
                      <p className="text-sm text-gray-600">{step.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}