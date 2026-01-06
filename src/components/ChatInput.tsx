'use client'

import React, { useState, useRef, useEffect } from 'react'
import { FiSend, FiPaperclip } from 'react-icons/fi'

interface ChatInputProps {
  onSendMessage: (message: string) => void
  isLoading: boolean
  showWelcome: boolean
  onStartChat: () => void
}

export default function ChatInput({
  onSendMessage,
  isLoading,
  showWelcome,
  onStartChat,
}: ChatInputProps) {
  const [message, setMessage] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !isLoading) {
      if (showWelcome) {
        onStartChat()
      }
      onSendMessage(message)
      setMessage('')
      inputRef.current?.focus()
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e as unknown as React.FormEvent)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-gray-200 bg-white p-3 flex items-center gap-2"
    >
      <button
        type="button"
        className="p-2 text-gray-400 hover:text-gray-600 transition-colors rounded-lg hover:bg-gray-100"
        aria-label="Attach file"
      >
        <FiPaperclip className="w-5 h-5" />
      </button>

      <input
        ref={inputRef}
        type="text"
        value={message}
        onChange={e => setMessage(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Type your message..."
        disabled={isLoading}
        className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all disabled:opacity-50 placeholder-gray-400"
      />

      <button
        type="submit"
        disabled={isLoading || !message.trim()}
        className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
        aria-label="Send message"
      >
        <FiSend className="w-5 h-5" />
      </button>
    </form>
  )
}
