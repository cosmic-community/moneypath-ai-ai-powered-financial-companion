import ChatInterface from '@/components/ChatInterface'

export default function ChatbotPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              AI Financial Advisor
            </h1>
            <p className="text-gray-600 text-lg">
              Ask me anything about your finances, goals, or schemes
            </p>
          </div>
          
          <ChatInterface />
        </div>
      </div>
    </div>
  )
}