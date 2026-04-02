'use client'

import { useState } from 'react'
import { ChevronDown, Check, Ghost } from 'lucide-react'
import { DemonwareModels } from '@/lib/models/DemonwareModels'

const AVAILABLE_MODELS = [
  {
    id: 'Demonware-GHOST',
    name: 'Demonware-GHOST',
    description: 'Ultra-fast, efficient reasoning model',
    capability: 'General Purpose',
    speed: 'Ultra Fast',
    context: '128K tokens'
  },
  {
    id: 'Demonware-AI-GHOST-GPT-6',
    name: 'Demonware-AI-GHOST-GPT-6',
    description: 'Next-generation AI with advanced reasoning, creative capabilities, and 256K context',
    capability: 'Advanced Multi-Modal AI',
    speed: 'Ultra Lightning Fast',
    context: '256K tokens'
  }
]

const DEMONWARE_MODELS = DemonwareModels.getAllModels()

interface Model {
  id: string
  name: string
  description: string
  capability: string
  speed: string
  context: string
}

export default function ModelSelector({ 
  selectedModel, 
  onModelChange 
}: { 
  selectedModel: string
  onModelChange: (model: string) => void 
}) {
  const [isOpen, setIsOpen] = useState(false)

  const currentModel = AVAILABLE_MODELS.find(m => m.id === selectedModel) || 
                      DEMONWARE_MODELS.find(m => m.id === selectedModel) ||
                      AVAILABLE_MODELS[0]

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-demonware-800 border border-demonware-700 rounded-lg px-4 py-3 flex items-center justify-between hover:bg-demonware-700 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <Ghost className="h-5 w-5 text-ghost-500" />
          <div className="text-left">
            <div className="font-medium text-white">{currentModel.name}</div>
            <div className="text-sm text-demonware-400">Advanced AI Model</div>
          </div>
        </div>
        <ChevronDown className="h-5 w-5 text-demonware-400" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-demonware-800 border border-demonware-700 rounded-lg shadow-xl z-50">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Available Models</h3>
            <div className="mt-6 pt-4 border-t border-demonware-700">
              <h4 className="text-sm font-medium text-demonware-400 mb-2">Demonware Models ({DEMONWARE_MODELS.length})</h4>
              <div className="space-y-3">
                {AVAILABLE_MODELS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => {
                      onModelChange(model.id)
                      setIsOpen(false)
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                      selectedModel === model.id
                        ? 'bg-ghost-600 text-white border-ghost-500'
                        : 'bg-demonware-700 text-demonware-300 border-demonware-600 hover:bg-demonware-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-white">{model.name}</div>
                        <div className="text-sm text-demonware-400">{model.description}</div>
                        <div className="text-xs text-demonware-500 mt-1">
                          {model.capability} • {model.speed} • {model.context}
                        </div>
                      </div>
                    </div>
                    {selectedModel === model.id && (
                      <Check className="h-4 w-4 text-ghost-400" />
                    )}
                  </button>
                ))}
                
                <div className="mt-6 pt-4 border-t border-demonware-700">
                  <h4 className="text-sm font-medium text-demonware-400 mb-4">Advanced Demonware Models</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {DEMONWARE_MODELS.filter(model => !AVAILABLE_MODELS.some(available => available.id === model.id)).map((model) => (
                      <button
                        key={model.id}
                        onClick={() => {
                          onModelChange(model.id)
                          setIsOpen(false)
                        }}
                        className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                          selectedModel === model.id
                            ? 'bg-ghost-600 text-white border-ghost-500'
                            : 'bg-demonware-700 text-demonware-300 border-demonware-600 hover:bg-demonware-600'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-white">{model.name}</div>
                            <div className="text-sm text-demonware-400">{model.description}</div>
                            <div className="text-xs text-demonware-500 mt-1">
                              {model.capability} • {model.speed} • {model.context}
                            </div>
                          </div>
                        </div>
                        {selectedModel === model.id && (
                          <Check className="h-4 w-4 text-ghost-400" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
