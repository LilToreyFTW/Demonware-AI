export interface DemonwareModel {
  id: string
  name: string
  description: string
  capability: string
  speed: string
  context: string
  version: string
  features: string[]
  provider: 'anthropic' | 'vertex' | 'bedrock' | 'foundry'
  pricing?: {
    input?: number
    output?: number
  }
}
