'use client'

import React, { useState, useRef, useEffect } from 'react'
import { FiSend, FiPhone, FiMinus, FiX, FiPaperclip } from 'react-icons/fi'
import ChatHeader from './ChatHeader'
import ChatMessages from './ChatMessages'
import ChatInput from './ChatInput'
import QuickReplies from './QuickReplies'
import WelcomeScreen from './WelcomeScreen'
import { Message, Conversation } from '@/types/chat'
import { chatWithAgent } from '@/lib/api'

const QUICK_REPLIES = [
  'What are your pricing plans?',
  'How do I get started?',
  'What features do you offer?',
  'Do you have a free trial?',
  'What is your support availability?',
  'How can I reset my password?',
]

export default function ChatInterface() {
  const [conversation, setConversation] = useState<Conversation>({
    messages: [],
    history: [],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [showWelcome, setShowWelcome] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [apiKey, setApiKey] = useState('')

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_LYZR_API_KEY ||
                (typeof window !== 'undefined' ? (window as any).__LYZR_API_KEY : '')

    if (!key) {
      fetch('/api/config')
        .then(res => res.json())
        .then(data => setApiKey(data.apiKey || ''))
        .catch(err => console.error('Failed to fetch API key:', err))
    } else {
      setApiKey(key)
    }
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [conversation.messages])

  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return

    setShowWelcome(false)

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
      timestamp: new Date(),
    }

    setConversation(prev => ({
      messages: [...prev.messages, userMessage],
      history: [
        ...prev.history,
        { role: 'user', content: message },
      ],
    }))

    setIsLoading(true)

    const loadingMessage: Message = {
      id: `loading-${Date.now()}`,
      role: 'agent',
      content: '',
      timestamp: new Date(),
      isLoading: true,
    }

    setConversation(prev => ({
      ...prev,
      messages: [...prev.messages, loadingMessage],
    }))

    try {
      const result = await chatWithAgent(
        message,
        conversation.history.concat([{ role: 'user', content: message }]),
        apiKey
      )

      setConversation(prev => {
        const messages = prev.messages.filter(m => m.id !== loadingMessage.id)

        const agentMessage: Message = {
          id: `agent-${Date.now()}`,
          role: 'agent',
          content: result.message,
          timestamp: new Date(),
        }

        return {
          messages: [...messages, agentMessage],
          history: [
            ...prev.history,
            { role: 'user', content: message },
            { role: 'agent', content: result.message },
          ],
        }
      })
    } catch (error) {
      console.error('Error sending message:', error)
      setConversation(prev => {
        const messages = prev.messages.filter(m => m.id !== loadingMessage.id)

        const errorMessage: Message = {
          id: `agent-${Date.now()}`,
          role: 'agent',
          content: 'I apologize, but I encountered an error. Please try again or contact our support team.',
          timestamp: new Date(),
        }

        return {
          ...prev,
          messages: [...messages, errorMessage],
        }
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply)
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          onClick={() => setIsMinimized(false)}
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all"
          aria-label="Open chat"
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <span className="text-xl">💬</span>
          </div>
        </button>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-200">
      <ChatHeader
        onMinimize={() => setIsMinimized(true)}
        onClose={() => setIsMinimized(true)}
      />

      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
        {showWelcome && conversation.messages.length === 0 ? (
          <WelcomeScreen />
        ) : (
          <ChatMessages messages={conversation.messages} />
        )}
        <div ref={messagesEndRef} />
      </div>

      {!showWelcome && conversation.messages.length > 0 && (
        <QuickReplies
          replies={QUICK_REPLIES.slice(0, 3)}
          onSelect={handleQuickReply}
          disabled={isLoading}
        />
      )}

      <ChatInput
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
        showWelcome={showWelcome}
        onStartChat={() => setShowWelcome(false)}
      />
    </div>
  )
}
