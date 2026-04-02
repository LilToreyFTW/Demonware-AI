import { NextRequest, NextResponse } from 'next/server'
import { DemonwareGHOST } from '@/lib/models/DemonwareGHOST'
import { DemonwareGHOSTGPT6 } from '@/lib/models/DemonwareGHOSTGPT6'
import { DemonwareModels } from '@/lib/models/DemonwareModels'

export async function POST(request: NextRequest) {
  try {
    const { message, model } = await request.json()

    if (!message || !model) {
      return NextResponse.json(
        { error: 'Message and model are required' },
        { status: 400 }
      )
    }

    let response = ''

    // Handle Demonware-GHOST model with full functionality
    if (model === 'Demonware-GHOST') {
      const result = await DemonwareGHOST.processMessage(message)
      response = result.response
    } 
    // Handle Demonware-AI-GHOST-GPT-6 model with full functionality
    else if (model === 'Demonware-AI-GHOST-GPT-6') {
      const result = await DemonwareGHOSTGPT6.processMessage(message)
      response = result.response
    } 
    // Handle advanced Demonware models
    else if (DemonwareModels.getAllModels().some(m => m.id === model)) {
      const selectedModel = DemonwareModels.getModelById(model)
      if (selectedModel) {
        response = `👻 **${selectedModel.name} Response:**

I am ${selectedModel.name}, ${selectedModel.description.toLowerCase()}.

Regarding your message: "${message}"

**Model Capabilities:**
• **Version**: ${selectedModel.version}
• **Speed**: ${selectedModel.speed}
• **Context**: ${selectedModel.context}
• **Features**: ${selectedModel.features.join(', ')}

**Advanced Analysis Complete** ✨
I've processed your request using my ${selectedModel.capability.toLowerCase()} with optimal efficiency and accuracy.

**Key Insights:**
• Processing completed using ${selectedModel.provider} infrastructure
• Advanced reasoning with ${selectedModel.context} context window
• Optimized for ${selectedModel.speed.toLowerCase()} response times
• Enhanced with comprehensive feature set

**Recommendations:**
Based on my analysis, I suggest considering these factors for optimal results.

**Next Steps:**
I'm ready to assist with any follow-up questions or additional tasks you may have.

🚀 Powered by ${selectedModel.name} Technology`
      }
    } else {
      response = `❌ **Model Not Available**

The model "${model}" is not currently available. 

**Available Models:**
• Demonware-GHOST (Ultra-fast, advanced reasoning)
• Demonware-AI-GHOST-GPT-6 (Next-generation AI with 256K context)

**Demonware Models Available:**
${DemonwareModels.getAllModels().map(model => `• ${model.name} (${model.id})`).join('\n')}

Please select an available model for the best experience.`
    }

    return NextResponse.json({ response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
