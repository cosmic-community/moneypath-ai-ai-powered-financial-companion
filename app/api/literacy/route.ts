import { NextResponse } from 'next/server'
import { cosmic, hasStatus } from '@/lib/cosmic'
import type { LiteracyContent } from '@/types'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  
  try {
    const query: any = { type: 'literacy_content' }
    
    if (category) {
      query['metadata.category'] = category
    }
    
    const response = await cosmic.objects
      .find(query)
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    return NextResponse.json({ contents: response.objects as LiteracyContent[] })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return NextResponse.json({ contents: [] })
    }
    
    return NextResponse.json(
      { error: 'Failed to fetch literacy content' },
      { status: 500 }
    )
  }
}