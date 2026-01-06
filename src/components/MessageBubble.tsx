'use client'

import React from 'react'
import { Message } from '@/types/chat'
import { formatDistanceToNow } from 'date-fns'

interface MessageBubbleProps {
  message: Message
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-2 mb-2`}
    >
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} gap-1 max-w-xs`}>
        <div
          className={`rounded-2xl px-4 py-3 break-words ${
            isUser
              ? 'bg-blue-600 text-white rounded-br-none'
              : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>
        <span className={`text-xs ${isUser ? 'text-gray-500' : 'text-gray-400'}`}>
          {formatDistanceToNow(new Date(message.timestamp), { addSuffix: true })}
        </span>
      </div>
    </div>
  )
}
