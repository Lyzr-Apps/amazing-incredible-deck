export interface Message {
  id: string
  role: 'user' | 'agent'
  content: string
  timestamp: Date
  isLoading?: boolean
}

export interface Conversation {
  messages: Message[]
  history: Array<{ role: string; content: string }>
}

export interface AgentResponse {
  message: string
  success: boolean
  error?: string
}
