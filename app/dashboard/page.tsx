import { cosmic, hasStatus } from '@/lib/cosmic'
import type { Goal, Alert, FinancialProfile } from '@/types'
import DashboardStats from '@/components/DashboardStats'
import GoalCard from '@/components/GoalCard'
import AlertCard from '@/components/AlertCard'
import ExpenseChart from '@/components/ExpenseChart'

export default async function DashboardPage() {
  // In a real app, get userId from session/auth
  const userId = 'demo-user-id'
  
  let goals: Goal[] = []
  let alerts: Alert[] = []
  let profile: FinancialProfile | null = null
  
  try {
    // Fetch user's goals
    const goalsResponse = await cosmic.objects
      .find({
        type: 'goals',
        'metadata.user': userId
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    goals = goalsResponse.objects as Goal[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      goals = []
    }
  }
  
  try {
    // Fetch recent alerts
    const alertsResponse = await cosmic.objects
      .find({
        type: 'alerts',
        'metadata.user': userId
      })
      .props(['id', 'title', 'metadata'])
      .depth(1)
    
    alerts = (alertsResponse.objects as Alert[]).slice(0, 5)
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      alerts = []
    }
  }
  
  try {
    // Fetch financial profile
    const profileResponse = await cosmic.objects
      .findOne({
        type: 'financial_profiles',
        'metadata.user': userId
      })
      .props(['id', 'title', 'metadata'])
      .depth(1)
    
    profile = profileResponse.object as FinancialProfile
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      profile = null
    }
  }
  
  const activeGoals = goals.filter(g => g.metadata.status === 'active')
  const completedGoals = goals.filter(g => g.metadata.status === 'completed')
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Financial Dashboard
          </h1>
          <p className="text-gray-600 text-lg">
            Welcome back! Here's your financial overview
          </p>
        </div>
        
        {/* Stats Overview */}
        <DashboardStats 
          totalGoals={goals.length}
          activeGoals={activeGoals.length}
          completedGoals={completedGoals.length}
          healthScore={profile?.metadata.health_score || 0}
        />
        
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Goals Section */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Your Goals</h2>
              <button className="btn-primary">
                Add Goal
              </button>
            </div>
            
            {activeGoals.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-gray-500 text-lg mb-4">No active goals yet</p>
                <button className="btn-primary mx-auto">
                  Create Your First Goal
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {activeGoals.map(goal => (
                  <GoalCard key={goal.id} goal={goal} />
                ))}
              </div>
            )}
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Alerts */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recent Alerts</h2>
              {alerts.length === 0 ? (
                <div className="card text-center py-8">
                  <p className="text-gray-500">No recent alerts</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {alerts.map(alert => (
                    <AlertCard key={alert.id} alert={alert} />
                  ))}
                </div>
              )}
            </div>
            
            {/* Expense Breakdown */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Expense Breakdown</h2>
              <ExpenseChart />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}