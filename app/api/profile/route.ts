import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import type { User, FinancialProfile } from '@/types'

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
    const userResponse = await cosmic.objects
      .findOne({
        type: 'users',
        id: userId
      })
      .props(['id', 'title', 'metadata'])
      .depth(1)
    
    const user = userResponse.object as User
    
    try {
      const profileResponse = await cosmic.objects
        .findOne({
          type: 'financial_profiles',
          'metadata.user': userId
        })
        .props(['id', 'title', 'metadata'])
        .depth(1)
      
      const profile = profileResponse.object as FinancialProfile
      
      return NextResponse.json({ user, profile })
    } catch (error) {
      if (hasStatus(error) && error.status === 404) {
        return NextResponse.json({ user, profile: null })
      }
      throw error
    }
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch profile' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { phoneNumber, name, language } = body
    
    if (!phoneNumber || !name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    const response = await cosmic.objects.insertOne({
      type: 'users',
      title: name,
      metadata: {
        phone_number: phoneNumber,
        preferred_language: language || 'en',
        name,
        age: 0,
        occupation: '',
        household_size: 0,
        monthly_income: 0,
        monthly_expenses: 0,
        onboarding_completed: false
      }
    })
    
    return NextResponse.json({ user: response.object })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json()
    const { userId, ...updates } = body
    
    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }
    
    const response = await cosmic.objects.updateOne(userId, {
      metadata: updates
    })
    
    return NextResponse.json({ user: response.object })
  } catch (error) {
    console.error('Error updating user:', error)
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    )
  }
}