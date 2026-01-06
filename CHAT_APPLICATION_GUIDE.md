# Customer Support Chat Application - Quick Start Guide

## What Was Built

A fully functional Next.js chat application that provides a modern, professional customer support interface with AI-powered responses using the Lyzr AI agent platform.

## Agent Information

- **Agent ID:** `695d435152ab53b7bf376df7`
- **Agent Type:** Customer Support AI
- **Purpose:** Answer customer queries with contextual awareness

## Quick Start

### 1. Start the Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:3333`

### 2. Access the Chat
- Open the homepage
- Look for the chat widget in the bottom-right corner
- Click to start chatting

## Key Features at a Glance

### Visual Design
- **Professional Theme:** Blue and white gradient design
- **Responsive Layout:** Works on desktop and mobile
- **Modern UI:** Smooth animations and transitions

### User Experience
- **Welcome Screen:** Friendly greeting with feature highlights
- **Message Bubbles:** Clear distinction between user and agent
- **Auto-scroll:** Automatically scrolls to latest messages
- **Typing Indicator:** Shows when agent is "thinking"
- **Quick Replies:** Suggested common questions
- **Timestamps:** Shows when each message was sent

### Functionality
- **Real-time Chat:** Send and receive messages instantly
- **Conversation Memory:** Agent remembers context from earlier messages
- **Error Handling:** Graceful fallback messages if agent unavailable
- **Minimize/Close:** Collapse or hide chat window
- **Focus Management:** Automatic focus on input field

## Files Overview

### Core Chat Components

| File | Purpose |
|------|---------|
| `src/components/ChatInterface.tsx` | Main chat container and state management |
| `src/components/ChatHeader.tsx` | Header with agent info and controls |
| `src/components/ChatMessages.tsx` | Message list display |
| `src/components/MessageBubble.tsx` | Individual message styling |
| `src/components/ChatInput.tsx` | Input field and send button |
| `src/components/QuickReplies.tsx` | Quick suggestion chips |
| `src/components/TypingIndicator.tsx` | Animated typing dots |
| `src/components/WelcomeScreen.tsx` | Initial greeting screen |

### API & Logic

| File | Purpose |
|------|---------|
| `src/lib/api.ts` | Functions for chatting with agent |
| `src/types/chat.ts` | TypeScript type definitions |
| `app/api/chat/route.ts` | Chat endpoint (server-side) |
| `app/api/config/route.ts` | Configuration endpoint |

### Pages

| File | Purpose |
|------|---------|
| `app/page.tsx` | Main landing page with chat widget |
| `app/layout.tsx` | Root layout (pre-configured) |

## How the Chat Works

### Step-by-Step Flow

1. **User Types Message**
   - Types in the input field at bottom
   - Presses Enter or clicks Send button

2. **Message Sent**
   - Message appears in blue bubble on right
   - Timestamp shows when sent
   - Input field clears

3. **Agent Responds**
   - Typing indicator shows (animated dots)
   - Request sent to Lyzr AI agent API
   - Agent processes with conversation context

4. **Response Displayed**
   - White bubble appears on left
   - Message shows full agent response
   - Timestamp shows when received
   - Auto-scrolls to show latest message

5. **Continue Conversation**
   - Send follow-up messages
   - Agent remembers context from previous messages
   - Quick reply suggestions show after first response

## Configuration

### Environment Setup
The API key is already configured in `.env.local`:
```env
LYZR_API_KEY=sk-default-obhGvAo6gG9YT9tu6ChjyXLqnw7TxSGY
```

**Note:** This is used securely on the server-side only. Never expose API keys in client-side code.

### Customization Options

#### Change Chat Position
In `src/components/ChatInterface.tsx`:
```typescript
// Change from 'bottom-4 right-4' to any position
<div className="fixed bottom-4 right-4 z-50 ...">
```

#### Modify Quick Replies
In `src/components/ChatInterface.tsx`:
```typescript
const QUICK_REPLIES = [
  'Your custom question 1?',
  'Your custom question 2?',
  // Add or remove questions here
]
```

#### Update Welcome Message
In `src/components/WelcomeScreen.tsx`, edit the heading and description

#### Change Chat Window Size
In `src/components/ChatInterface.tsx`:
```typescript
// w-96 = width: 384px, h-[600px] = height: 600px
<div className="... w-96 h-[600px] ...">
```

## API Integration Details

### Chat Endpoint: POST /api/chat

**How it works:**
1. Client sends message to `/api/chat`
2. Server receives message and conversation history
3. Server securely sends to Lyzr AI agent using API key
4. Server receives response from agent
5. Server sends response back to client

**Request:**
```json
{
  "message": "What are your pricing plans?",
  "conversationHistory": [
    { "role": "user", "content": "Hello" },
    { "role": "agent", "content": "Hi! How can I help?" }
  ]
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "We offer three pricing tiers...",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "I apologize, but I was unable to process your request...",
  "error": "API error details"
}
```

## Usage Examples

### Example 1: Pricing Question
```
User: "What are your pricing plans?"

Agent: "We offer three pricing tiers:
- Starter: $29/month with basic features
- Professional: $79/month with advanced features
- Enterprise: Custom pricing

Which tier interests you?"
```

### Example 2: Feature Inquiry
```
User: "What features do you offer?"

Agent: "Our platform includes:
✓ Real-time chat support
✓ AI-powered responses
✓ Conversation history
✓ Multi-channel support
✓ Advanced analytics

Would you like details about any feature?"
```

### Example 3: Technical Support
```
User: "How do I reset my password?"

Agent: "Here's how to reset your password:

1. Click 'Forgot Password' on the login page
2. Enter your registered email address
3. Click the reset link sent to your email
4. Create your new password
5. Sign in with your new password

Still having issues? I can escalate to our support team."
```

### Example 4: Multi-turn Conversation
```
User: "Do you have a free trial?"

Agent: "Yes! We offer a 14-day free trial with full access to all features. No credit card required."

User: "What happens after the trial ends?"

Agent: "After 14 days, you can:
- Choose a paid plan (starting at $29/month)
- Keep a free basic account with limited features
- Continue with the trial (request extension)

Which option interests you?"
```

## Features Breakdown

### 1. Welcome Screen
- Shown before any messages
- Friendly greeting with robot emoji
- Feature cards highlighting benefits
- Encourages user to start chatting

### 2. Chat Interface
- **Minimize button:** Collapses to floating icon
- **Close button:** Hides chat completely
- **Online indicator:** Green dot shows agent available
- **Message bubbles:** Clear visual distinction

### 3. Input Area
- **Text input:** Full-width message input
- **Send button:** Blue arrow icon
- **Attachment button:** Placeholder for file uploads
- **Enter to send:** Shift+Enter for new lines

### 4. Quick Replies
- Show after first response
- Suggest common follow-up questions
- Click to auto-send message
- Disabled while loading

### 5. Error Handling
- Network errors show fallback message
- Invalid inputs prevented client-side
- Server-side error handling with graceful messages
- User guided to contact support if needed

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Fully responsive

## Performance Notes

- **Lightweight:** Minimal dependencies, fast load time
- **Optimized:** No unnecessary re-renders
- **Secure:** API key stored server-side only
- **Fast:** Single API call per message

## Troubleshooting

### Chat not appearing?
1. Clear browser cache
2. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. Check browser console for errors
4. Verify `.env.local` has LYZR_API_KEY

### Messages not sending?
1. Check internet connection
2. Look at browser Network tab for failed requests
3. Verify API endpoint `/api/chat` is accessible
4. Check server logs for errors

### Agent not responding?
1. Verify LYZR_API_KEY is correct
2. Check agent ID is correct: `695d435152ab53b7bf376df7`
3. Look for rate limiting (wait 30 seconds, try again)
4. Contact Lyzr support if agent appears offline

### Styling looks broken?
1. Restart dev server: `npm run dev`
2. Clear `.next` folder: `rm -rf .next`
3. Clear node_modules and reinstall if needed
4. Verify `tailwind.config.cjs` exists and is valid

## Next Steps

### To Customize Further
1. Edit welcome message in `WelcomeScreen.tsx`
2. Add/change quick reply suggestions
3. Modify color scheme in component files
4. Adjust chat window size and position

### To Integrate Elsewhere
1. Import `ChatInterface` component into any page
2. Component is self-contained with all logic
3. No additional setup required

### To Add Features
- **File uploads:** Handle in `ChatInput.tsx`
- **Message ratings:** Add reactions in `MessageBubble.tsx`
- **Search:** Add search input above message area
- **Export chat:** Add download button in header

## Support

For questions or issues:
1. Check the CHAT_APP_IMPLEMENTATION.md file for detailed docs
2. Review component files for code comments
3. Check browser console for error messages
4. Contact Lyzr AI support team

## Summary

You now have a complete, production-ready customer support chat application that:

✓ Integrates with Lyzr AI agent platform
✓ Provides professional user interface
✓ Maintains conversation context
✓ Handles errors gracefully
✓ Responds instantly to messages
✓ Works on all devices

The application is ready to deploy and customize for your specific needs!

---

**Ready to launch?** Run `npm run dev` and start chatting!
