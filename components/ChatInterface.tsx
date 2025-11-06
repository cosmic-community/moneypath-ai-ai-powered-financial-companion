'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Mic, Volume2, Trash2 } from 'lucide-react'
import { voiceService } from '@/lib/voice'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI financial advisor. How can I help you today?',
      timestamp: new Date().toISOString()
    }
  ])
  const [input, setInput] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }
  
  useEffect(() => {
    scrollToBottom()
  }, [messages])
  
  const handleSend = async () => {
    if (!input.trim()) return
    
    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    }
    
    setMessages(prev => [...prev, userMessage])
    setInput('')
    
    // Simulate AI response (in real app, call your AI API)
    setTimeout(() => {
      const assistantMessage: Message = {
        role: 'assistant',
        content: 'I understand your question. Based on your financial profile, here\'s my recommendation...',
        timestamp: new Date().toISOString()
      }
      setMessages(prev => [...prev, assistantMessage])
    }, 1000)
  }
  
  const handleVoiceInput = async () => {
    try {
      setIsListening(true)
      const transcript = await voiceService.listen('en')
      setInput(transcript)
      setIsListening(false)
    } catch (error) {
      console.error('Voice input failed:', error)
      setIsListening(false)
    }
  }
  
  const handleSpeak = async (text: string) => {
    try {
      setIsSpeaking(true)
      await voiceService.speak(text, 'en')
      setIsSpeaking(false)
    } catch (error) {
      console.error('Speech failed:', error)
      setIsSpeaking(false)
    }
  }
  
  const handleClear = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Chat cleared. How can I help you?',
        timestamp: new Date().toISOString()
      }
    ])
  }
  
  return (
    <div className="card h-[600px] flex flex-col">
      {/* Chat Header */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Chat</h2>
        <button
          onClick={handleClear}
          className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          title="Clear chat"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
      
      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <p className="text-sm md:text-base">{message.content}</p>
              {message.role === 'assistant' && (
                <button
                  onClick={() => handleSpeak(message.content)}
                  className="mt-2 p-1 rounded hover:bg-gray-200 transition-colors"
                  title="Listen to response"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input Area */}
      <div className="pt-4 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything about finance..."
            className="input-field"
          />
          <button
            onClick={handleVoiceInput}
            disabled={isListening}
            className={`p-3 rounded-lg transition-colors ${
              isListening 
                ? 'bg-danger-100 text-danger-600' 
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
            title="Voice input"
          >
            <Mic className="w-5 h-5" />
          </button>
          <button
            onClick={handleSend}
            className="btn-primary"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}