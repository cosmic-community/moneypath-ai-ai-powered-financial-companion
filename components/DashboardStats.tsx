import { Target, TrendingUp, CheckCircle, Activity } from 'lucide-react'

interface DashboardStatsProps {
  totalGoals: number
  activeGoals: number
  completedGoals: number
  healthScore: number
}

export default function DashboardStats({ 
  totalGoals, 
  activeGoals, 
  completedGoals, 
  healthScore 
}: DashboardStatsProps) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Goals */}
      <div className="card hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Total Goals</p>
            <p className="text-3xl font-bold text-gray-900">{totalGoals}</p>
          </div>
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
            <Target className="w-6 h-6 text-primary-600" />
          </div>
        </div>
      </div>
      
      {/* Active Goals */}
      <div className="card hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Active Goals</p>
            <p className="text-3xl font-bold text-gray-900">{activeGoals}</p>
          </div>
          <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-accent-600" />
          </div>
        </div>
      </div>
      
      {/* Completed Goals */}
      <div className="card hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Completed</p>
            <p className="text-3xl font-bold text-gray-900">{completedGoals}</p>
          </div>
          <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center">
            <CheckCircle className="w-6 h-6 text-success-600" />
          </div>
        </div>
      </div>
      
      {/* Health Score */}
      <div className="card hover:shadow-xl transition-shadow duration-300">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-sm font-medium mb-1">Health Score</p>
            <p className="text-3xl font-bold text-gray-900">{healthScore || 0}/100</p>
          </div>
          <div className="w-12 h-12 bg-warning-100 rounded-xl flex items-center justify-center">
            <Activity className="w-6 h-6 text-warning-600" />
          </div>
        </div>
      </div>
    </div>
  )
}