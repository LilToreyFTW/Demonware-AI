'use client'

import { useState } from 'react'
import { Ghost, Sparkles, Brain, Zap } from 'lucide-react'
import ModelSelector from '@/components/ModelSelector'
import ChatInterface from '@/components/ChatInterface'
import FeatureCards from '@/components/FeatureCards'

export default function Home() {
  const [selectedModel, setSelectedModel] = useState('Demonware-AI-GHOST-GPT-6')

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-6">
          <Ghost className="h-12 w-12 text-ghost-500 mr-3" />
          <h1 className="text-4xl font-bold text-white">
            Demonware
            <span className="text-ghost-400">AI</span>
          </h1>
        </div>
        <p className="text-xl text-demonware-300 mb-8">
          Advanced AI Assistant Platform with Multiple Models
        </p>
        <div className="flex justify-center space-x-4 mb-8">
          <div className="bg-demonware-800 border border-demonware-700 rounded-lg px-4 py-2">
            <span className="text-ghost-400 font-medium">10 Models Available</span>
          </div>
          <div className="bg-demonware-800 border border-demonware-700 rounded-lg px-4 py-2">
            <span className="text-ghost-400 font-medium">256K Context</span>
          </div>
          <div className="bg-demonware-800 border border-demonware-700 rounded-lg px-4 py-2">
            <span className="text-ghost-400 font-medium">Ultra Fast</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-1">
          <ModelSelector selectedModel={selectedModel} onModelChange={setSelectedModel} />
        </div>
        <div className="lg:col-span-2">
          <ChatInterface selectedModel={selectedModel} />
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Key Features</h2>
        <FeatureCards />
      </div>

      <div className="text-center text-demonware-400">
        <p>&copy; 2024 Demonware AI. Advanced AI Assistant Platform.</p>
      </div>
    </main>
  )
}
