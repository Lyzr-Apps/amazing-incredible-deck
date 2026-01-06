'use client'

import React from 'react'
import { FiMinus, FiX, FiPhone } from 'react-icons/fi'

interface ChatHeaderProps {
  onMinimize: () => void
  onClose: () => void
}

export default function ChatHeader({ onMinimize, onClose }: ChatHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4 border-b border-blue-800">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <span className="text-white text-lg">🤖</span>
          </div>
          <div>
            <h3 className="font-semibold text-white">Customer Support</h3>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <p className="text-xs text-blue-100">Online</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onMinimize}
            className="p-1.5 hover:bg-white hover:bg-opacity-10 rounded-lg transition-all"
            aria-label="Minimize"
          >
            <FiMinus className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-white hover:bg-opacity-10 rounded-lg transition-all"
            aria-label="Close"
          >
            <FiX className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
