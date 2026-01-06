# Customer Support Chat Application - Implementation Guide

## Overview

A complete Next.js chat application that integrates with the Lyzr AI agent platform. The application provides a modern, professional chat interface for customer support with intelligent conversational AI.

**Agent ID:** `695d435152ab53b7bf376df7`
**Agent Name:** Customer Support Agent

## Project Structure

```
/app/project/
├── app/
│   ├── page.tsx                    # Main landing page with chat
│   ├── layout.tsx                  # Root layout
│   ├── api/
│   │   ├── chat/route.ts          # Chat API endpoint
│   │   └── config/route.ts        # Configuration API endpoint
│   └── globals.css                # Global styles
├── src/
│   ├── components/
│   │   ├── ChatInterface.tsx       # Main chat container
│   │   ├── ChatHeader.tsx          # Header with agent info
│   │   ├── ChatMessages.tsx        # Message display area
│   │   ├── MessageBubble.tsx       # Individual message bubble
│   │   ├── ChatInput.tsx           # Input field and send button
│   │   ├── QuickReplies.tsx        # Quick suggestion chips
│   │   ├── TypingIndicator.tsx     # Typing animation
│   │   └── WelcomeScreen.tsx       # Initial welcome state
│   ├── lib/
│   │   └── api.ts                  # API communication functions
│   ├── types/
│   │   └── chat.ts                 # TypeScript types
│   └── utils/
├── public/                         # Static assets
└── package.json                    # Dependencies

```

## Features Implemented

### 1. Modern Chat Interface
- **Professional blue/white theme** with gradient accents
- **Responsive layout** optimized for desktop and mobile
- **Chat bubbles** with proper alignment and styling:
  - User messages: Right-aligned, blue background
  - Agent responses: Left-aligned, white with subtle shadow
- **Timestamps** in relative format (e.g., "2 min ago")
- **Auto-scroll** to latest messages

### 2. Header Section
- Agent avatar with online status indicator
- Agent name and "Online" status badge
- Minimize button (collapses to floating chat icon)
- Close button (minimizes chat)
- Gradient background (blue)

### 3. Message Area
- Scrollable message container
- Message bubbles with proper spacing and readability
- Typing indicator with animated dots
- Timestamp for each message
- Conversation memory within session

### 4. Input Section
- Text input field with placeholder
- Send button with arrow icon (FiSend from react-icons)
- Attachment button placeholder (FiPaperclip)
- Enter key to send support
- Disabled state while loading
- Focus management

### 5. Quick Replies
- Suggestion chips below messages
- Common follow-up questions
- Click to send predefined responses
- Outlined style with hover states
- Responsive layout

### 6. Welcome State
- Friendly greeting message
- Feature cards (Quick Answers, 24/7, Expert Help, Easy Chat)
- Instructions for getting started
- Shown before first message

### 7. AI Integration
- Server-side API route for secure agent communication
- Conversation history tracking
- Error handling with fallback messages
- Loading state indicators
- Support for conversation context

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Install Dependencies
```bash
npm install
```

All required packages are already in `package.json`:
- `react-icons`: Icon library for UI elements
- `date-fns`: Timestamp formatting
- `tailwindcss`: Utility-first CSS
- Next.js 15+ with TypeScript support

### Environment Configuration

Ensure `.env.local` contains:
```env
LYZR_API_KEY=your-api-key-here
```

The API key is used server-side for secure agent communication.

## Running the Application

### Development Mode
```bash
npm run dev
```
Access the app at `http://localhost:3333`

### Production Build
```bash
npm run build
npm start
```

## Component Breakdown

### ChatInterface.tsx
**Purpose:** Main container managing all chat state and logic

**Key Features:**
- Message state management (user + agent messages)
- Conversation history tracking
- Loading state handling
- Message sending and receiving
- Welcome screen management
- Auto-scroll to latest messages

**Props:** None (root component)

**State:**
- `conversation`: Messages and history
- `isLoading`: Loading indicator
- `isMinimized`: Chat window state
- `showWelcome`: Welcome screen visibility
- `apiKey`: Agent API key

### ChatHeader.tsx
**Purpose:** Display agent information and window controls

**Features:**
- Agent avatar and name
- Online status indicator (green dot with pulse)
- Minimize button
- Close button

**Props:**
- `onMinimize`: Callback for minimize button
- `onClose`: Callback for close button

### ChatMessages.tsx
**Purpose:** Render message list with proper formatting

**Features:**
- Maps through message array
- Displays typing indicator for loading state
- Proper spacing and alignment

**Props:**
- `messages`: Array of Message objects

### MessageBubble.tsx
**Purpose:** Individual message styling and formatting

**Features:**
- Conditional styling based on user/agent role
- Right-align for user messages (blue)
- Left-align for agent messages (white)
- Timestamp display
- Text wrapping and whitespace preservation

**Props:**
- `message`: Single Message object

**Styling:**
```
User: bg-blue-600, text-white, rounded-br-none
Agent: bg-white, border border-gray-200, rounded-bl-none, shadow-sm
```

### ChatInput.tsx
**Purpose:** Message input and sending

**Features:**
- Text input field
- Send button with icon
- Attachment button placeholder
- Enter key handling (Shift+Enter for new line support)
- Auto-focus management
- Disabled state during loading

**Props:**
- `onSendMessage`: Callback with message text
- `isLoading`: Disable input while loading
- `showWelcome`: Welcome screen state
- `onStartChat`: Callback to exit welcome state

### QuickReplies.tsx
**Purpose:** Quick suggestion chips for common questions

**Features:**
- Chip-based UI with outlined style
- Hover states with blue accent
- Disabled state during loading
- Customizable replies
- Click to send predefined message

**Props:**
- `replies`: Array of suggestion strings
- `onSelect`: Callback with selected reply
- `disabled`: Disable during loading

### TypingIndicator.tsx
**Purpose:** Animated typing indicator

**Features:**
- Three bouncing dots
- Staggered animation timing
- Styled to match agent message bubbles

### WelcomeScreen.tsx
**Purpose:** Initial greeting and feature showcase

**Features:**
- Friendly welcome message
- Feature cards with icons:
  - Quick Answers (blue)
  - 24/7 Available (purple)
  - Expert Help (green)
  - Easy Chat (orange)
- Getting started instructions
- Robot emoji avatar

## API Routes

### POST /api/chat
**Purpose:** Process user messages and communicate with agent

**Request Body:**
```json
{
  "message": "User's question",
  "conversationHistory": [
    { "role": "user", "content": "..." },
    { "role": "agent", "content": "..." }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Agent's response text",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error description",
  "message": "Fallback message for user"
}
```

### GET /api/config
**Purpose:** Retrieve configuration (API key verification)

**Response:**
```json
{
  "apiKey": "sk-..."
}
```

## Type Definitions

### Message
```typescript
interface Message {
  id: string                    // Unique identifier
  role: 'user' | 'agent'       // Message sender
  content: string              // Message text
  timestamp: Date              // Message time
  isLoading?: boolean          // Loading state indicator
}
```

### Conversation
```typescript
interface Conversation {
  messages: Message[]          // Display messages
  history: Array<{             // Agent conversation history
    role: string
    content: string
  }>
}
```

### AgentResponse
```typescript
interface AgentResponse {
  message: string              // Response text
  success: boolean             // Success status
  error?: string               // Error message if failed
}
```

## Styling & Theme

### Color Scheme
- **Primary Blue:** `#2563eb` (blue-600), `#1d4ed8` (blue-700)
- **Background:** White and gray-50/100
- **Text:** Gray-800 (dark), Gray-500/400 (light)
- **Accent:** Blue for interactive elements

### Key Classes
- Chat container: `fixed bottom-4 right-4 w-96 h-[600px]`
- Header: `bg-gradient-to-r from-blue-600 to-blue-700`
- User message: `bg-blue-600 text-white rounded-br-none`
- Agent message: `bg-white border border-gray-200 rounded-bl-none`
- Button hover: `hover:bg-opacity-10` (for header buttons)

### Responsive Design
- Mobile: Full-width adjustments via Tailwind responsive prefixes
- Desktop: Fixed width (384px), height (600px)
- Scrollable areas: `overflow-y-auto`

## Message Flow

```
User Input
    ↓
ChatInput Component (capture text)
    ↓
handleSendMessage() in ChatInterface
    ↓
Add user message to state
Show loading indicator
    ↓
POST /api/chat (server-side API route)
    ↓
API route calls Lyzr Agent API
    ↓
Add agent response to state
Clear loading indicator
    ↓
Display in ChatMessages component
Auto-scroll to latest
```

## Error Handling

### Fallback Messages
If the agent cannot respond, users see:
> "I apologize, but I was unable to process your request. Please try again or contact our support team for further assistance."

### Error Scenarios
1. **Network Error:** Fallback message shown
2. **API Key Missing:** Server responds with 500 error
3. **Invalid Message:** Client-side validation prevents empty messages
4. **Agent API Error:** Graceful degradation with fallback

## Quick Replies Data

Default quick replies:
- "What are your pricing plans?"
- "How do I get started?"
- "What features do you offer?"
- "Do you have a free trial?"
- "What is your support availability?"
- "How can I reset my password?"

(Only first 3 shown in UI for space efficiency)

## Conversation Memory

The application maintains:
1. **Display Messages:** Array of formatted Message objects shown to user
2. **Agent History:** Conversation history array sent to agent API for context

This allows the agent to maintain context across multiple turns within a single session.

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Responsive layout supported

## Performance Optimization

- **Client-side:** Lightweight components, minimal re-renders
- **Server-side:** API key stored securely in environment
- **Network:** Single chat API call per user message
- **UI:** Smooth animations with Tailwind CSS

## Deployment Considerations

### Environment Variables Required
- `LYZR_API_KEY`: Agent API key (server-side only)

### No Additional Configuration Needed
- No OAuth or authentication setup
- No toast/notification library configuration
- No additional build steps

### Deployment Platforms
- Vercel (recommended)
- Netlify
- AWS Amplify
- Any Node.js compatible platform

## Sample Conversations

### Example 1: Pricing Inquiry
```
User: "What are your pricing plans?"
Agent: "We offer three pricing tiers:
- Starter: $29/month with basic features
- Professional: $79/month with advanced features
- Enterprise: Custom pricing for large organizations
Would you like more details about any plan?"
```

### Example 2: Feature Question
```
User: "What features do you offer?"
Agent: "Our platform includes:
- Real-time chat support
- AI-powered responses
- Conversation history
- Multi-channel support
- Analytics dashboard
For a complete feature list, visit our features page."
```

### Example 3: Technical Support
```
User: "How can I reset my password?"
Agent: "To reset your password:
1. Click 'Forgot Password' on the login page
2. Enter your email address
3. Click the reset link in your email
4. Create a new password
If you don't receive the email, check your spam folder."
```

## Customization Guide

### Adding More Quick Replies
Edit `QUICK_REPLIES` array in `/src/components/ChatInterface.tsx`:
```typescript
const QUICK_REPLIES = [
  'Your custom question 1?',
  'Your custom question 2?',
  'Your custom question 3?',
  // ... more questions
]
```

### Changing Theme Colors
Modify Tailwind color classes in components:
- `from-blue-600 to-blue-700`: Header gradient
- `bg-blue-600`: User message background
- `bg-white`: Agent message background
- `hover:bg-blue-700`: Button hover state

### Customizing Welcome Message
Edit `/src/components/WelcomeScreen.tsx`:
```typescript
<h2 className="text-2xl font-bold text-gray-800 mb-2">
  Your custom welcome message
</h2>
```

### Adjusting Chat Window Size
Edit the fixed dimensions in `/src/components/ChatInterface.tsx`:
```typescript
<div className="fixed bottom-4 right-4 z-50 w-96 h-[600px]">
  {/* Change w-96 and h-[600px] to desired dimensions */}
</div>
```

## Troubleshooting

### Chat not responding
1. Verify `LYZR_API_KEY` is set in `.env.local`
2. Check browser console for API errors
3. Ensure agent ID is correct: `695d435152ab53b7bf376df7`

### Styling issues
1. Ensure Tailwind CSS is properly configured
2. Clear `.next` folder and restart dev server
3. Verify `tailwind.config.cjs` includes all template paths

### Messages not scrolling
1. Check if parent container has proper `overflow-y-auto`
2. Verify `useEffect` for `scrollToBottom` is working
3. Inspect DOM for any height constraints

### Icons not showing
1. Verify `react-icons` is installed: `npm list react-icons`
2. Check import statements use correct icon pack (FiSend, FiPaperclip, etc.)
3. Clear node_modules and reinstall if needed

## Future Enhancements

Potential additions:
- File upload/attachment handling
- Message reactions/ratings
- Conversation export/download
- Multi-language support
- Dark mode theme toggle
- Read receipts/delivery status
- Typing indicators from agent
- Message search/filtering
- Conversation persistence (database)

## Support & Resources

- Lyzr AI Documentation: https://docs.lyzr.ai
- Next.js Documentation: https://nextjs.org/docs
- React Icons: https://react-icons.github.io/react-icons
- Tailwind CSS: https://tailwindcss.com/docs

## License

This application is built as part of the Lyzr AI platform integration.

---

**Last Updated:** January 6, 2026
**Application Version:** 1.0.0
