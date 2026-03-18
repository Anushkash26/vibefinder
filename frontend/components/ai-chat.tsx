'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import ChatMessageBubble from '@/components/chat-message-bubble'
import { Send, Sparkles } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

const initialMessages = [
  {
    id: '1',
    text: "Hi! I'm VibeFinder AI. Based on your group's mood votes, I can suggest even more personalized places. What else would you like to know?",
    isUser: false
  },
  {
    id: '2',
    text: 'Are there any good outdoor spots nearby that have both food and entertainment?',
    isUser: true
  },
  {
    id: '3',
    text: "Absolutely! Based on your location and mood preferences, I'd recommend checking out venues with outdoor seating, live music, and restaurant options. Would you like me to search for specific cuisine types?",
    isUser: false
  }
]

export default function AIChat() {
  const [messages, setMessages] = useState(initialMessages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!input.trim()) return

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      text: input,
      isUser: true
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: "That's a great question! Let me search for more options that match your criteria. I'll be back with some fantastic suggestions for your group.",
        isUser: false
      }
      setMessages(prev => [...prev, aiMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Card className="p-6 bg-card border-border glassmorphism h-[600px] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
        <Sparkles className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-bold text-white">Ask VibeFinder AI</h3>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2">
        {messages.map((message) => (
          <ChatMessageBubble
            key={message.id}
            message={message.text}
            isUser={message.isUser}
          />
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
            <div className="max-w-xs lg:max-w-md">
              <div className="px-4 py-3 rounded-xl bg-white/10 border border-white/20">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="flex gap-3">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask for a custom suggestion..."
          className="flex-1 bg-white/10 border-white/20 text-white placeholder-gray-500 rounded-lg focus:border-purple-500 focus:ring-0"
          disabled={isLoading}
        />
        <Button
          onClick={handleSendMessage}
          disabled={!input.trim() || isLoading}
          className="px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  )
}
