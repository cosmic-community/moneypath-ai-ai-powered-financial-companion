import { NextResponse } from 'next/server'
import { cosmic } from '@/lib/cosmic'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, sessionId, message, language } = body
    
    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }
    
    // In a real application, integrate with an AI service like OpenAI
    // For demo purposes, return a simple response
    const response = {
      role: 'assistant',
      content: `I understand your question: "${message}". Based on your financial profile, I recommend focusing on your savings goals and exploring government schemes that match your eligibility.`,
      timestamp: new Date().toISOString()
    }
    
    // Optionally save to Cosmic
    if (userId && sessionId) {
      try {
        await cosmic.objects.insertOne({
          type: 'chat_logs',
          title: `Chat Session ${sessionId}`,
          metadata: {
            user: userId,
            session_id: sessionId,
            messages: [
              {
                role: 'user',
                content: message,
                timestamp: new Date().toISOString(),
                language: language || 'en'
              },
              response
            ],
            language: language || 'en'
          }
        })
      } catch (error) {
        console.error('Failed to save chat log:', error)
      }
    }
    
    return NextResponse.json({ response })
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process message' },
      { status: 500 }
    )
  }
}