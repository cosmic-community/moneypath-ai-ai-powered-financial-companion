'use client'

import { useState } from 'react'
import { ChevronRight, ChevronLeft, Volume2 } from 'lucide-react'
import { voiceService } from '@/lib/voice'

interface FormData {
  name: string
  age: string
  occupation: string
  householdSize: string
  monthlyIncome: string
  monthlyExpenses: string
}

export default function OnboardingForm() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    age: '',
    occupation: '',
    householdSize: '',
    monthlyIncome: '',
    monthlyExpenses: ''
  })
  
  const totalSteps = 6
  
  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      // Submit form
      console.log('Form submitted:', formData)
    }
  }
  
  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }
  
  const handleSpeak = async (text: string) => {
    try {
      await voiceService.speak(text, 'en')
    } catch (error) {
      console.error('Speech failed:', error)
    }
  }
  
  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }
  
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-lg font-medium text-gray-900">What's your name?</label>
              <button
                onClick={() => handleSpeak("What's your name?")}
                className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateFormData('name', e.target.value)}
              placeholder="Enter your name"
              className="input-field text-lg"
              autoFocus
            />
          </div>
        )
      
      case 2:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-lg font-medium text-gray-900">How old are you?</label>
              <button
                onClick={() => handleSpeak("How old are you?")}
                className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => updateFormData('age', e.target.value)}
              placeholder="Enter your age"
              className="input-field text-lg"
              autoFocus
            />
          </div>
        )
      
      case 3:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-lg font-medium text-gray-900">What's your occupation?</label>
              <button
                onClick={() => handleSpeak("What's your occupation?")}
                className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <select
              value={formData.occupation}
              onChange={(e) => updateFormData('occupation', e.target.value)}
              className="input-field text-lg"
              autoFocus
            >
              <option value="">Select occupation</option>
              <option value="farmer">Farmer</option>
              <option value="business">Business Owner</option>
              <option value="employee">Employee</option>
              <option value="self-employed">Self-Employed</option>
              <option value="retired">Retired</option>
              <option value="student">Student</option>
              <option value="other">Other</option>
            </select>
          </div>
        )
      
      case 4:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-lg font-medium text-gray-900">How many people in your household?</label>
              <button
                onClick={() => handleSpeak("How many people in your household?")}
                className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <input
              type="number"
              value={formData.householdSize}
              onChange={(e) => updateFormData('householdSize', e.target.value)}
              placeholder="Enter household size"
              className="input-field text-lg"
              autoFocus
            />
          </div>
        )
      
      case 5:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-lg font-medium text-gray-900">What's your monthly income?</label>
              <button
                onClick={() => handleSpeak("What's your monthly income?")}
                className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">₹</span>
              <input
                type="number"
                value={formData.monthlyIncome}
                onChange={(e) => updateFormData('monthlyIncome', e.target.value)}
                placeholder="Enter monthly income"
                className="input-field text-lg pl-8"
                autoFocus
              />
            </div>
          </div>
        )
      
      case 6:
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <label className="text-lg font-medium text-gray-900">What are your monthly expenses?</label>
              <button
                onClick={() => handleSpeak("What are your monthly expenses?")}
                className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">₹</span>
              <input
                type="number"
                value={formData.monthlyExpenses}
                onChange={(e) => updateFormData('monthlyExpenses', e.target.value)}
                placeholder="Enter monthly expenses"
                className="input-field text-lg pl-8"
                autoFocus
              />
            </div>
          </div>
        )
      
      default:
        return null
    }
  }
  
  return (
    <div className="card max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Step {step} of {totalSteps}</span>
          <span>{Math.round((step / totalSteps) * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>
      
      {/* Form Step */}
      <div className="mb-8 min-h-[200px]">
        {renderStep()}
      </div>
      
      {/* Navigation Buttons */}
      <div className="flex gap-4">
        {step > 1 && (
          <button
            onClick={handlePrevious}
            className="btn-secondary flex-1"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>
        )}
        <button
          onClick={handleNext}
          className="btn-primary flex-1"
        >
          {step === totalSteps ? 'Complete' : 'Next'}
          {step < totalSteps && <ChevronRight className="w-5 h-5" />}
        </button>
      </div>
    </div>
  )
}