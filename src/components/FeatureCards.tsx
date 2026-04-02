'use client'

import { Brain, Zap, Shield, Sparkles } from 'lucide-react'

export default function FeatureCards() {
  const features = [
    {
      icon: Brain,
      title: 'Advanced Reasoning',
      description: 'State-of-the-art reasoning capabilities for complex problem-solving'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Ultra-fast response times with optimized performance'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Enterprise-grade security with complete data privacy'
    },
    {
      icon: Sparkles,
      title: 'Creative Intelligence',
      description: 'Advanced creative capabilities for content generation and innovation'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {features.map((feature, index) => (
        <div
          key={index}
          className="bg-demonware-800 border border-demonware-700 rounded-lg p-6 hover:border-ghost-500 transition-colors"
        >
          <feature.icon className="h-8 w-8 text-ghost-500 mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
          <p className="text-demonware-400 text-sm">{feature.description}</p>
        </div>
      ))}
    </div>
  )
}
