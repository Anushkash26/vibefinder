'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface ChatMessageBubbleProps {
  message: string
  isUser: boolean
  avatar?: string
  name?: string
}

export default function ChatMessageBubble({ message, isUser, avatar, name }: ChatMessageBubbleProps) {
  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {!isUser && (
        <Avatar className="w-8 h-8 rounded-full">
          <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold">
            AI
          </AvatarFallback>
        </Avatar>
      )}

      <div className={`max-w-xs lg:max-w-md ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {!isUser && (
          <p className="text-xs text-gray-500 px-3 mb-1">VibeFinder AI</p>
        )}
        <div
          className={`px-4 py-3 rounded-xl ${
            isUser
              ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              : 'bg-white/10 border border-white/20 text-gray-100'
          }`}
        >
          <p className="text-sm leading-relaxed">{message}</p>
        </div>
      </div>

      {isUser && (
        <Avatar className="w-8 h-8 rounded-full">
          <AvatarFallback className="bg-white/20 text-white text-xs font-bold">
            {avatar || 'You'}
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  )
}
