'use client'

import React from 'react'

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-2xl px-4 py-3 shadow-sm">
      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }}></div>
      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }}></div>
      <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }}></div>
    </div>
  )
}
