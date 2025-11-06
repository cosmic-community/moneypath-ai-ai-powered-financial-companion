import type { Goal } from '@/types'
import { Target, TrendingUp } from 'lucide-react'

interface GoalCardProps {
  goal: Goal
}

export default function GoalCard({ goal }: GoalCardProps) {
  const progress = (goal.metadata.current_amount / goal.metadata.target_amount) * 100
  const progressClamped = Math.min(progress, 100)
  
  const categoryIcons: Record<string, string> = {
    education: '🎓',
    farming: '🌾',
    marriage: '💑',
    health: '🏥',
    business: '💼',
    home: '🏠',
    other: '🎯'
  }
  
  return (
    <div className="card hover:shadow-xl transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{categoryIcons[goal.metadata.category] || '🎯'}</div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{goal.title}</h3>
            <p className="text-sm text-gray-600 capitalize">{goal.metadata.category}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
          goal.metadata.priority === 'high' 
            ? 'bg-danger-100 text-danger-700' 
            : goal.metadata.priority === 'medium'
            ? 'bg-warning-100 text-warning-700'
            : 'bg-gray-100 text-gray-700'
        }`}>
          {goal.metadata.priority}
        </span>
      </div>
      
      <div className="space-y-3">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600">Progress</span>
            <span className="font-semibold text-primary-600">{progressClamped.toFixed(1)}%</span>
          </div>
          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full transition-all duration-500"
              style={{ width: `${progressClamped}%` }}
            />
          </div>
        </div>
        
        {/* Amount Info */}
        <div className="flex justify-between items-center">
          <div>
            <p className="text-sm text-gray-600">Saved</p>
            <p className="text-lg font-bold text-gray-900">₹{goal.metadata.current_amount.toLocaleString()}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Target</p>
            <p className="text-lg font-bold text-gray-900">₹{goal.metadata.target_amount.toLocaleString()}</p>
          </div>
        </div>
        
        {/* Time Frame */}
        <div className="flex items-center gap-2 text-sm text-gray-600 pt-3 border-t border-gray-100">
          <TrendingUp className="w-4 h-4" />
          <span>Target: {goal.metadata.time_frame} months</span>
        </div>
      </div>
    </div>
  )
}