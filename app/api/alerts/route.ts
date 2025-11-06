import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import type { Alert } from '@/types'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get('userId')
  
  if (!userId) {
    return NextResponse.json(
      { error: 'User ID is required' },
      { status: 400 }
    )
  }
  
  try {
    const response = await cosmic.objects
      .find({
        type: 'alerts',
        'metadata.user': userId
      })
      .props(['id', 'title', 'metadata'])
      .depth(1)
    
    const alerts = response.objects as Alert[]
    const sortedAlerts = alerts.sort((a, b) => {
      const dateA = new Date(a.metadata.created_date || '').getTime()
      const dateB = new Date(b.metadata.created_date || '').getTime()
      return dateB - dateA
    })
    
    return NextResponse.json({ alerts: sortedAlerts })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json({ alerts: [] })
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch alerts' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, alertType, severity, message, messageHi } = body
    
    if (!userId || !alertType || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    const response = await cosmic.objects.insertOne({
      type: 'alerts',
      title: `Alert: ${alertType}`,
      metadata: {
        user: userId,
        alert_type: alertType,
        severity: severity || 'info',
        message,
        message_hi: messageHi || message,
        read: false,
        created_date: new Date().toISOString()
      }
    })
    
    return NextResponse.json({ alert: response.object })
  } catch (error) {
    console.error('Error creating alert:', error)
    return NextResponse.json(
      { error: 'Failed to create alert' },
      { status: 500 }
    )
  }
}