import { DemonwareModel } from '@/types/model'

export class DemonwareModels {
  private static readonly ALL_MODELS: DemonwareModel[] = [
    {
      id: 'demonware-3-5-haiku',
      name: 'Demonware 3.5 Haiku',
      description: 'Fast and efficient model for quick responses',
      capability: 'Text Generation',
      speed: 'Ultra Fast',
      context: '200K tokens',
      version: '3.5',
      features: ['Fast Response', 'Low Cost', 'High Throughput'],
      provider: 'anthropic' as const,
      pricing: { input: 0.00025, output: 0.00125 }
    },
    {
      id: 'demonware-3-5-sonnet',
      name: 'Demonware 3.5 Sonnet',
      description: 'Balanced model for general tasks',
      capability: 'Text & Code Generation',
      speed: 'Fast',
      context: '200K tokens',
      version: '3.5',
      features: ['Balanced Performance', 'Code Generation', 'Reasoning'],
      provider: 'anthropic' as const,
      pricing: { input: 0.0003, output: 0.0015 }
    },
    {
      id: 'demonware-3-7-sonnet',
      name: 'Demonware 3.7 Sonnet',
      description: 'Advanced model for complex tasks',
      capability: 'Advanced Text & Code Generation',
      speed: 'Fast',
      context: '200K tokens',
      version: '3.7',
      features: ['Advanced Reasoning', 'Complex Problem Solving', 'Code Analysis'],
      provider: 'anthropic' as const,
      pricing: { input: 0.00075, output: 0.00375 }
    },
    {
      id: 'demonware-haiku-4-5',
      name: 'Demonware Haiku 4.5',
      description: 'Latest fast model with improved capabilities',
      capability: 'Text Generation',
      speed: 'Ultra Fast',
      context: '200K tokens',
      version: '4.5',
      features: ['Latest Architecture', 'Improved Speed', 'Better Context'],
      provider: 'anthropic' as const,
      pricing: { input: 0.00025, output: 0.00125 }
    },
    {
      id: 'demonware-sonnet-4',
      name: 'Demonware Sonnet 4',
      description: 'Current generation model with enhanced capabilities',
      capability: 'Advanced Text & Code Generation',
      speed: 'Fast',
      context: '200K tokens',
      version: '4.0',
      features: ['Enhanced Reasoning', 'Better Code Generation', 'Improved Accuracy'],
      provider: 'anthropic' as const,
      pricing: { input: 0.0075, output: 0.0375 }
    },
    {
      id: 'demonware-sonnet-4-5',
      name: 'Demonware Sonnet 4.5',
      description: 'Latest generation model with superior capabilities',
      capability: 'Advanced Multi-Modal AI',
      speed: 'Very Fast',
      context: '200K tokens',
      version: '4.5',
      features: ['Latest Architecture', 'Superior Performance', 'Enhanced Reasoning'],
      provider: 'anthropic' as const,
      pricing: { input: 0.0075, output: 0.0375 }
    },
    {
      id: 'demonware-opus-4',
      name: 'Demonware Opus 4',
      description: 'High-performance model for complex reasoning',
      capability: 'Expert-Level AI',
      speed: 'Moderate',
      context: '200K tokens',
      version: '4.0',
      features: ['Expert Reasoning', 'Complex Analysis', 'Deep Understanding'],
      provider: 'anthropic' as const,
      pricing: { input: 0.015, output: 0.075 }
    },
    {
      id: 'demonware-opus-4-1',
      name: 'Demonware Opus 4.1',
      description: 'Latest high-performance model with enhanced capabilities',
      capability: 'Expert-Level AI+',
      speed: 'Moderate',
      context: '200K tokens',
      version: '4.1',
      features: ['Latest Architecture', 'Enhanced Expertise', 'Superior Analysis'],
      provider: 'anthropic' as const,
      pricing: { input: 0.015, output: 0.075 }
    }
  ]

  static getAllModels(): DemonwareModel[] {
    return this.ALL_MODELS
  }

  static getModelById(id: string): DemonwareModel | undefined {
    return this.ALL_MODELS.find(model => model.id === id)
  }
}
