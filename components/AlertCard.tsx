import type { Alert } from '@/types'
import { AlertCircle, Info, AlertTriangle } from 'lucide-react'

interface AlertCardProps {
  alert: Alert
}

export default function AlertCard({ alert }: AlertCardProps) {
  const severityConfig = {
    info: {
      icon: Info,
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-700',
      borderColor: 'border-primary-200'
    },
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-warning-50',
      textColor: 'text-warning-700',
      borderColor: 'border-warning-200'
    },
    critical: {
      icon: AlertCircle,
      bgColor: 'bg-danger-50',
      textColor: 'text-danger-700',
      borderColor: 'border-danger-200'
    }
  }
  
  const config = severityConfig[alert.metadata.severity]
  const Icon = config.icon
  
  return (
    <div className={`p-4 rounded-lg border-l-4 ${config.bgColor} ${config.borderColor}`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${config.textColor} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <p className={`font-medium ${config.textColor} mb-1 capitalize`}>
            {alert.metadata.alert_type.replace('_', ' ')}
          </p>
          <p className="text-sm text-gray-700">{alert.metadata.message}</p>
        </div>
      </div>
    </div>
  )
}