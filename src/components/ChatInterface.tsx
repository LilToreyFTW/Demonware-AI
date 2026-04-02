'use client'

import { useState } from 'react'
import { Send, Sparkles } from 'lucide-react'

export default function ChatInterface({ selectedModel }: { selectedModel: string }) {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Array<{ role: string; content: string; timestamp: string }>>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    }

    setMessages(prev => [...prev, userMessage])
    setMessage('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, model: selectedModel })
      })

      const data = await response.json()
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: data.response,
        timestamp: new Date().toISOString()
      }])
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date().toISOString()
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-demonware-800 border border-demonware-700 rounded-lg p-6">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-white mb-2">Chat Interface</h2>
        <p className="text-demonware-400 text-sm">Using: {selectedModel}</p>
      </div>

      <div className="h-96 overflow-y-auto mb-4 space-y-4 bg-demonware-900 rounded-lg p-4">
        {messages.length === 0 ? (
          <div className="text-center text-demonware-500 py-8">
            <Sparkles className="h-12 w-12 mx-auto mb-4 text-ghost-500" />
            <p>Start a conversation with {selectedModel}</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg ${
                msg.role === 'user'
                  ? 'bg-ghost-600 text-white ml-8'
                  : 'bg-demonware-700 text-demonware-100 mr-8'
              }`}
            >
              <div className="text-sm font-medium mb-1">
                {msg.role === 'user' ? 'You' : selectedModel}
              </div>
              <div className="whitespace-pre-wrap">{msg.content}</div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="bg-demonware-700 text-demonware-100 p-3 rounded-lg mr-8">
            <div className="flex items-center space-x-2">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-ghost-500"></div>
              <span>Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex space-x-2">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-demonware-700 border border-demonware-600 rounded-lg px-4 py-2 text-white placeholder-demonware-400 focus:outline-none focus:border-ghost-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !message.trim()}
          className="bg-ghost-600 text-white px-4 py-2 rounded-lg hover:bg-ghost-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="h-5 w-5" />
        </button>
      </form>
    </div>
  )
}
