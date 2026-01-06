'use client'

import React from 'react'

interface QuickRepliesProps {
  replies: string[]
  onSelect: (reply: string) => void
  disabled: boolean
}

export default function QuickReplies({
  replies,
  onSelect,
  disabled,
}: QuickRepliesProps) {
  return (
    <div className="border-t border-gray-200 bg-gray-50 p-3 flex flex-wrap gap-2">
      {replies.map((reply, index) => (
        <button
          key={index}
          onClick={() => onSelect(reply)}
          disabled={disabled}
          className="text-xs bg-white border border-gray-300 rounded-full px-3 py-1.5 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {reply}
        </button>
      ))}
    </div>
  )
}
