import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import type { Goal } from '@/types'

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
        type: 'goals',
        'metadata.user': userId
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return NextResponse.json({ goals: response.objects as Goal[] })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json({ goals: [] })
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch goals' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, title, category, targetAmount, timeFrame } = body
    
    if (!userId || !title || !category || !targetAmount || !timeFrame) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    const response = await cosmic.objects.insertOne({
      type: 'goals',
      title,
      metadata: {
        user: userId,
        category,
        target_amount: targetAmount,
        current_amount: 0,
        time_frame: timeFrame,
        status: 'active',
        priority: 'medium',
        created_date: new Date().toISOString()
      }
    })
    
    return NextResponse.json({ goal: response.object })
  } catch (error) {
    console.error('Error creating goal:', error)
    return NextResponse.json(
      { error: 'Failed to create goal' },
      { status: 500 }
    )
  }
}