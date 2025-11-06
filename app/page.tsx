import Link from 'next/link'
import { Mic, Target, BookOpen, Sparkles } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="bg-gradient-to-br from-primary-50 via-white to-accent-50">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            Welcome to MoneyPath AI
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-4 font-medium">
            Your AI-Powered Financial Companion
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            Achieve your financial goals with personalized guidance, government scheme recommendations, and financial literacy resources. Available in Hindi and English with voice support.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/onboarding" className="btn-primary text-lg px-8 py-4">
              <Sparkles className="w-5 h-5" />
              Get Started
            </Link>
            <Link href="/literacy" className="btn-outline text-lg px-8 py-4">
              <BookOpen className="w-5 h-5" />
              Learn More
            </Link>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-16">
          Why Choose MoneyPath AI?
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {/* Feature 1 */}
          <div className="card text-center hover:shadow-xl transition-shadow duration-300 animate-slide-in">
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mic className="w-8 h-8 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Voice-Enabled</h3>
            <p className="text-gray-600">
              Interact using voice in Hindi or English for easy accessibility
            </p>
          </div>
          
          {/* Feature 2 */}
          <div className="card text-center hover:shadow-xl transition-shadow duration-300 animate-slide-in" style={{ animationDelay: '0.1s' }}>
            <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-accent-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Smart Planning</h3>
            <p className="text-gray-600">
              AI-powered goal forecasting and personalized tracking
            </p>
          </div>
          
          {/* Feature 3 */}
          <div className="card text-center hover:shadow-xl transition-shadow duration-300 animate-slide-in" style={{ animationDelay: '0.2s' }}>
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-success-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Scheme Finder</h3>
            <p className="text-gray-600">
              Discover government schemes you qualify for instantly
            </p>
          </div>
          
          {/* Feature 4 */}
          <div className="card text-center hover:shadow-xl transition-shadow duration-300 animate-slide-in" style={{ animationDelay: '0.3s' }}>
            <div className="w-16 h-16 bg-warning-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-warning-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Financial Literacy</h3>
            <p className="text-gray-600">
              Learn with easy-to-understand resources and tutorials
            </p>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Start Your Financial Journey Today
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of users achieving their financial goals with MoneyPath AI
          </p>
          <Link href="/onboarding" className="inline-flex items-center gap-2 bg-white text-primary-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 text-lg">
            <Sparkles className="w-5 h-5" />
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  )
}