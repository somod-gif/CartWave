// src/components/home/features-section.tsx
import { Card, CardContent } from "@/app/_components/ui/card"
import { 
  CreditCard,
  Truck,
  SmartphoneNfc,
  MapPin,
  TrendingUp,
  Users,
  CheckCircle
} from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      title: "African Payments",
      description: "Accept payments across Africa with ease",
      icon: CreditCard,
      bullets: ["Paystack & Flutterwave", "Mobile Money", "Bank transfers", "Multi-currency"]
    },
    {
      title: "Local Logistics",
      description: "Seamless delivery across Africa",
      icon: Truck,
      bullets: ["Local carriers", "Real-time tracking", "Shipping calculators", "Pickup stations"]
    },
    {
      title: "Mobile First",
      description: "Perfect for Africa's mobile-first market",
      icon: SmartphoneNfc,
      bullets: ["Progressive Web App", "USSD support", "WhatsApp integration", "SMS notifications"]
    },
    {
      title: "Market Reach",
      description: "Sell across 54 African countries",
      icon: MapPin,
      bullets: ["Local language", "Country pricing", "Tax compliance", "Cross-border"]
    },
    {
      title: "Growth Tools",
      description: "Scale your business faster",
      icon: TrendingUp,
      bullets: ["Advanced analytics", "Marketing tools", "Inventory management", "Customer insights"]
    },
    {
      title: "Community",
      description: "Join Africa's e-commerce network",
      icon: Users,
      bullets: ["Seller community", "Expert mentorship", "Training programs", "Partner network"]
    }
  ]

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Built for African Commerce
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to sell online across Africa
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600 mb-4">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-center text-sm">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}