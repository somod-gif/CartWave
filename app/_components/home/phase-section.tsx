// src/app/_components/home/phase-section.tsx
import { Calendar, Rocket, Target, Globe, Zap, Users } from "lucide-react"

export function PhaseSection() {
  const phases = [
    {
      phase: "Phase 1",
      title: "Development & Testing",
      timeline: "Q4 2025 - Q2 2026",
      icon: Rocket,
      color: "from-blue-600 to-blue-700",
      features: [
        "Platform development",
        "Beta testing with 500+ businesses",
        "Core payment integration",
        "Basic escrow system"
      ],
      metrics: ["500+ Beta Users", "4 Core Countries", "99% Uptime Target"]
    },
    {
      phase: "Phase 2",
      title: "Public Launch & Growth",
      timeline: "Q3 2026 - Q4 2026",
      icon: Globe,
      color: "from-green-600 to-green-700",
      features: [
        "Public platform launch",
        "Expand to 15+ countries",
        "Advanced escrow features",
        "Logistics integration"
      ],
      metrics: ["10,000+ Stores", "15+ Countries", "24/7 Support"]
    },
    {
      phase: "Phase 3",
      title: "Scale & Ecosystem",
      timeline: "2027 & Beyond",
      icon: Target,
      color: "from-purple-600 to-purple-700",
      features: [
        "All 54 African countries",
        "API marketplace",
        "AI-powered insights",
        "Enterprise solutions"
      ],
      metrics: ["100,000+ Stores", "54 Countries", "100+ Integrations"]
    }
  ]

  return (
    <section className="bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600/10 to-blue-700/10 text-blue-600 mb-4">
            <Calendar className="h-4 w-4" />
            <span className="text-sm font-medium">2026 Launch Roadmap</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Building Africa's
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700"> Commerce Future</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Our phased approach to launching the complete e-commerce backbone for Africa in 2026.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Connector */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-green-600 to-purple-600 transform -translate-x-1/2" />
          
          <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-3 lg:gap-8">
            {phases.map((phase, index) => {
              const Icon = phase.icon
              const isMiddle = index === 1
              
              return (
                <div key={index} className={`relative ${isMiddle ? 'lg:mt-12' : ''}`}>
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 lg:left-1/2 lg:-translate-x-1/2">
                    <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${phase.color} flex items-center justify-center shadow-lg`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>
                  
                  <div className="pt-8 px-6 pb-6 bg-gradient-to-b from-white to-gray-50 rounded-2xl shadow-lg border border-gray-100">
                    <div className="text-center mb-6">
                      <div className="text-sm font-medium text-gray-500 mb-2">{phase.phase}</div>
                      <h3 className="text-xl font-bold mb-2">{phase.title}</h3>
                      <div className="inline-flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="h-4 w-4" />
                        {phase.timeline}
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2 flex items-center gap-2">
                          <Zap className="h-4 w-4 text-blue-500" />
                          Key Features
                        </h4>
                        <ul className="space-y-2">
                          {phase.features.map((feature, i) => (
                            <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
                              <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2 flex items-center gap-2">
                          <Users className="h-4 w-4 text-green-500" />
                          Target Metrics
                        </h4>
                        <div className="grid grid-cols-1 gap-2">
                          {phase.metrics.map((metric, i) => (
                            <div key={i} className="text-sm font-medium text-gray-800 bg-gray-50 px-3 py-2 rounded-lg">
                              {metric}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}