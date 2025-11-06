'use client'

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

export default function ExpenseChart() {
  // Demo data - in real app, fetch from user's transactions
  const data = [
    { name: 'Food', value: 8000, color: '#0ea5e9' },
    { name: 'Housing', value: 12000, color: '#d946ef' },
    { name: 'Transport', value: 4000, color: '#22c55e' },
    { name: 'Healthcare', value: 3000, color: '#f59e0b' },
    { name: 'Education', value: 5000, color: '#ef4444' },
    { name: 'Others', value: 3000, color: '#6b7280' },
  ]
  
  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Expenses</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value: number) => `₹${value.toLocaleString()}`}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}