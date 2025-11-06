import { cosmic, hasStatus } from '@/lib/cosmic'
import type { LiteracyContent } from '@/types'
import LiteracyCard from '@/components/LiteracyCard'
import { BookOpen, DollarSign, TrendingUp, FileText } from 'lucide-react'

export default async function LiteracyHubPage() {
  let contents: LiteracyContent[] = []
  
  try {
    const response = await cosmic.objects
      .find({ type: 'literacy_content' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    contents = response.objects as LiteracyContent[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      contents = []
    }
  }
  
  const categories = [
    { id: 'saving', name: 'Saving & Budgeting', icon: DollarSign, color: 'bg-success-100 text-success-600' },
    { id: 'schemes', name: 'Government Schemes', icon: FileText, color: 'bg-primary-100 text-primary-600' },
    { id: 'investment', name: 'Investment Basics', icon: TrendingUp, color: 'bg-accent-100 text-accent-600' },
    { id: 'glossary', name: 'Financial Glossary', icon: BookOpen, color: 'bg-warning-100 text-warning-600' },
  ]
  
  const contentsByCategory = categories.map(category => ({
    ...category,
    contents: contents.filter(c => c.metadata.category === category.id)
  }))
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Financial Literacy Hub
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Learn at your own pace with easy-to-understand resources
          </p>
        </div>
        
        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          {categories.map(category => {
            const Icon = category.icon
            return (
              <button
                key={category.id}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow duration-200"
              >
                <div className={`w-10 h-10 ${category.color} rounded-full flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-gray-900">{category.name}</span>
              </button>
            )
          })}
        </div>
        
        {/* Content Sections */}
        {contentsByCategory.map(category => {
          if (category.contents.length === 0) return null
          
          return (
            <div key={category.id} className="mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center`}>
                  <category.icon className="w-6 h-6" />
                </div>
                {category.name}
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.contents.map(content => (
                  <LiteracyCard key={content.id} content={content} />
                ))}
              </div>
            </div>
          )
        })}
        
        {contents.length === 0 && (
          <div className="card text-center py-16">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-500">
              Financial literacy content coming soon!
            </p>
          </div>
        )}
      </div>
    </div>
  )
}