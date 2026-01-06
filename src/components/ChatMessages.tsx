'use client'

import React from 'react'
import { Message } from '@/types/chat'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'

interface ChatMessagesProps {
  messages: Message[]
}

export default function ChatMessages({ messages }: ChatMessagesProps) {
  return (
    <div className="flex flex-col gap-3 p-4">
      {messages.map(message => (
        <React.Fragment key={message.id}>
          {message.isLoading ? (
            <div className="flex items-end gap-2">
              <TypingIndicator />
            </div>
          ) : (
            <MessageBubble message={message} />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
