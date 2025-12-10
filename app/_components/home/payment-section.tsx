// src/app/_components/home/payment-section.tsx
import { Globe, Smartphone, CreditCard, Building, Wifi } from "lucide-react"

export function PaymentSection() {
  const paymentMethods = [
    {
      method: "Mobile Money",
      description: "M-Pesa, MTN, Orange, Airtel across 35+ countries",
      icon: Smartphone,
      coverage: "35+ Countries",
      color: "from-green-600 to-green-700"
    },
    {
      method: "Cards",
      description: "Visa, Mastercard, Verve, local card schemes",
      icon: CreditCard,
      coverage: "54 Countries",
      color: "from-blue-600 to-blue-700"
    },
    {
      method: "Bank Transfers",
      description: "Direct bank transfers and instant EFT",
      icon: Building,
      coverage: "50+ Countries",
      color: "from-purple-600 to-purple-700"
    },
    {
      method: "Alternative Payments",
      description: "USSD, QR codes, cash payments, vouchers",
      icon: Wifi,
      coverage: "30+ Countries",
      color: "from-orange-600 to-orange-700"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/10 to-blue-700/10 text-blue-600 mb-4">
            <Globe className="h-4 w-4" />
            <span className="text-sm font-medium">Payment Network</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pan-African
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700"> Payment Rails</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Unified payment infrastructure across all 54 African countries with multiple payment options.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {paymentMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <div key={index} className="group">
                <div className="relative p-6 rounded-2xl border border-gray-100 bg-gradient-to-b from-white to-gray-50 group-hover:shadow-xl transition-all duration-300">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${method.color} mb-4`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{method.method}</h3>
                  <p className="text-gray-600 mb-4">{method.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-gray-700">{method.coverage}</div>
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Country Coverage Visualization */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-bold mb-4">Regional Coverage</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">West Africa</span>
                  <span className="font-bold text-blue-600">16 Countries</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">East Africa</span>
                  <span className="font-bold text-green-600">14 Countries</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Southern Africa</span>
                  <span className="font-bold text-purple-600">15 Countries</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">North Africa</span>
                  <span className="font-bold text-orange-600">9 Countries</span>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2">
              <h4 className="text-lg font-bold mb-4">Key Markets</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { country: "Nigeria", processors: ["Paystack", "Flutterwave"], color: "bg-green-100 text-green-800" },
                  { country: "Kenya", processors: ["M-Pesa", "Cards"], color: "bg-blue-100 text-blue-800" },
                  { country: "Ghana", processors: ["Mobile Money"], color: "bg-yellow-100 text-yellow-800" },
                  { country: "South Africa", processors: ["Cards", "EFT"], color: "bg-purple-100 text-purple-800" },
                  { country: "Egypt", processors: ["Fawry", "Cards"], color: "bg-red-100 text-red-800" },
                  { country: "Tanzania", processors: ["M-Pesa"], color: "bg-indigo-100 text-indigo-800" },
                  { country: "Uganda", processors: ["Mobile Money"], color: "bg-pink-100 text-pink-800" },
                  { country: "Côte d'Ivoire", processors: ["Orange Money"], color: "bg-orange-100 text-orange-800" }
                ].map((market, index) => (
                  <div key={index} className="bg-white p-3 rounded-xl border">
                    <div className="font-medium mb-1">{market.country}</div>
                    <div className="flex flex-wrap gap-1">
                      {market.processors.map((processor, i) => (
                        <span key={i} className="text-xs px-2 py-1 rounded-full bg-gray-100">
                          {processor}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}