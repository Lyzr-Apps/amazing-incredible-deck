'use client'

import React from 'react'
import ChatInterface from '@/components/ChatInterface'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <h1 className="text-5xl font-bold text-white mb-4">
          Customer Support Chat
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Experience intelligent customer support with our AI-powered chatbot.
          The chat window will appear in the bottom right corner.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white bg-opacity-10 backdrop-blur p-6 rounded-lg border border-white border-opacity-20">
            <div className="text-3xl mb-3">💬</div>
            <h3 className="font-semibold text-white mb-2">Instant Responses</h3>
            <p className="text-gray-300 text-sm">Get quick answers to your questions</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur p-6 rounded-lg border border-white border-opacity-20">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-white mb-2">Smart AI Agent</h3>
            <p className="text-gray-300 text-sm">Powered by advanced language models</p>
          </div>
          <div className="bg-white bg-opacity-10 backdrop-blur p-6 rounded-lg border border-white border-opacity-20">
            <div className="text-3xl mb-3">📱</div>
            <h3 className="font-semibold text-white mb-2">Always Available</h3>
            <p className="text-gray-300 text-sm">24/7 support at your fingertips</p>
          </div>
        </div>
      </div>

      <ChatInterface />
    </div>
  )
}
