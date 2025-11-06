import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import type { Scheme } from '@/types'

export async function GET() {
  try {
    const response = await cosmic.objects
      .find({ type: 'schemes' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return NextResponse.json({ schemes: response.objects as Scheme[] })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json({ schemes: [] })
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch schemes' },
      { status: 500 }
    )
  }
}