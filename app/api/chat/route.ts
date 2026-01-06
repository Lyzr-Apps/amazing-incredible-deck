import { NextRequest, NextResponse } from 'next/server'

const AGENT_ID = '695d435152ab53b7bf376df7'
const API_BASE_URL = 'https://agent-prod.studio.lyzr.ai'

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory } = await request.json()

    const apiKey = process.env.LYZR_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      )
    }

    if (!message || !message.trim()) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    const response = await fetch(
      `${API_BASE_URL}/v1/agent/${AGENT_ID}/chat`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          user_message: message,
          conversation_history: conversationHistory || [],
        }),
      }
    )

    if (!response.ok) {
      console.error('Agent API error:', response.statusText)
      return NextResponse.json(
        {
          success: false,
          message: 'I apologize, but I was unable to process your request. Please try again or contact our support team for further assistance.',
          error: `Agent API error: ${response.statusText}`,
        },
        { status: response.status }
      )
    }

    const data = await response.json()

    return NextResponse.json({
      success: true,
      message: data.message || data.response || 'Response received',
      data,
    })
  } catch (error) {
    console.error('Chat API error:', error)

    return NextResponse.json(
      {
        success: false,
        message: 'I apologize, but I was unable to process your request. Please try again or contact our support team for further assistance.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
