'use client'

import type { LiteracyContent } from '@/types'
import { Volume2, BookOpen } from 'lucide-react'
import { voiceService } from '@/lib/voice'

interface LiteracyCardProps {
  content: LiteracyContent
}

export default function LiteracyCard({ content }: LiteracyCardProps) {
  const handleSpeak = async () => {
    try {
      const text = content.metadata.language_content.en.content
      await voiceService.speak(text, 'en')
    } catch (error) {
      console.error('Speech failed:', error)
    }
  }
  
  return (
    <div className="card hover:shadow-xl transition-all duration-300 group">
      {content.metadata.featured_image && (
        <div className="mb-4 rounded-lg overflow-hidden">
          <img 
            src={`${content.metadata.featured_image.imgix_url}?w=600&h=300&fit=crop&auto=format,compress`}
            alt={content.title}
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-semibold text-gray-900 flex-1">
          {content.metadata.language_content.en.title}
        </h3>
        {content.metadata.audio_enabled && (
          <button
            onClick={handleSpeak}
            className="p-2 rounded-lg bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors duration-200"
            title="Listen to this content"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        )}
      </div>
      
      <p className="text-gray-600 mb-4 line-clamp-3">
        {content.metadata.language_content.en.summary || 
         content.metadata.language_content.en.content.substring(0, 150) + '...'}
      </p>
      
      <div className="flex items-center justify-between">
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          content.metadata.difficulty === 'beginner' 
            ? 'bg-success-100 text-success-700'
            : content.metadata.difficulty === 'intermediate'
            ? 'bg-warning-100 text-warning-700'
            : 'bg-danger-100 text-danger-700'
        }`}>
          {content.metadata.difficulty}
        </span>
        
        <button className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
          <BookOpen className="w-4 h-4" />
          Read More
        </button>
      </div>
    </div>
  )
}