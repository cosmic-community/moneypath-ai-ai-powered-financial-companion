import OnboardingForm from '@/components/OnboardingForm'

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Let's Get Started
            </h1>
            <p className="text-gray-600 text-lg">
              Help us understand your financial situation
            </p>
          </div>
          
          <OnboardingForm />
        </div>
      </div>
    </div>
  )
}