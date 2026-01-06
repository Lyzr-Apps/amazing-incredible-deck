'use client'

import React from 'react'
import { FiMessageSquare, FiHelpCircle, FiZap, FiClock } from 'react-icons/fi'

export default function WelcomeScreen() {
  return (
    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
      <div className="mb-6">
        <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4">
          <span className="text-3xl">🤖</span>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        Welcome to Customer Support
      </h2>
      <p className="text-gray-600 text-sm mb-8">
        How can we help you today? Ask us anything about our products and services.
      </p>

      <div className="grid grid-cols-2 gap-3 w-full mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-3">
          <FiZap className="w-5 h-5 text-blue-600 mx-auto mb-2" />
          <p className="text-xs font-medium text-gray-700">Quick Answers</p>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-3">
          <FiClock className="w-5 h-5 text-purple-600 mx-auto mb-2" />
          <p className="text-xs font-medium text-gray-700">24/7 Available</p>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-3">
          <FiHelpCircle className="w-5 h-5 text-green-600 mx-auto mb-2" />
          <p className="text-xs font-medium text-gray-700">Expert Help</p>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200 rounded-lg p-3">
          <FiMessageSquare className="w-5 h-5 text-orange-600 mx-auto mb-2" />
          <p className="text-xs font-medium text-gray-700">Easy Chat</p>
        </div>
      </div>

      <div className="text-xs text-gray-500">
        Try asking about pricing, features, or how to get started!
      </div>
    </div>
  )
}
