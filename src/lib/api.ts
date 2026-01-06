export async function chatWithAgent(
  message: string,
  conversationHistory: Array<{ role: string; content: string }>,
  apiKey: string
) {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        conversationHistory,
      }),
    })

    if (!response.ok) {
      throw new Error(`Chat API error: ${response.statusText}`)
    }

    const data = await response.json()
    return {
      success: data.success,
      message: data.message || 'Response received',
    }
  } catch (error) {
    console.error('Chat API error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to get response from agent',
      message: 'I apologize, but I was unable to process your request. Please try again or contact our support team for further assistance.',
    }
  }
}
