import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const algorithm = await db.algorithm.findUnique({
      where: { id },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            avatar: true,
            bio: true,
            isVerified: true,
            reputationScore: true
          }
        },
        pricingTiers: {
          where: { isActive: true },
          orderBy: { price: 'asc' }
        },
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true
              }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 10
        },
        _count: {
          select: {
            reviews: true,
            purchases: true
          }
        }
      }
    })

    if (!algorithm) {
      return NextResponse.json(
        { error: 'Algorithm not found' },
        { status: 404 }
      )
    }

    // Increment view count
    await db.algorithm.update({
      where: { id },
      data: { viewCount: { increment: 1 } }
    })

    // Format response
    const formattedAlgorithm = {
      ...algorithm,
      tags: JSON.parse(algorithm.tags || '[]'),
      pricingTiers: algorithm.pricingTiers.map(tier => ({
        ...tier,
        features: JSON.parse(tier.features || '[]')
      })),
      performanceMetrics: algorithm.performanceMetrics 
        ? JSON.parse(algorithm.performanceMetrics)
        : null
    }

    return NextResponse.json(formattedAlgorithm)
  } catch (error) {
    console.error('Error fetching algorithm:', error)
    return NextResponse.json(
      { error: 'Failed to fetch algorithm' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()

    const algorithm = await db.algorithm.update({
      where: { id },
      data: {
        ...body,
        tags: body.tags ? JSON.stringify(body.tags) : undefined,
        updatedAt: new Date()
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            avatar: true,
            isVerified: true,
            reputationScore: true
          }
        }
      }
    })

    // Format response
    const formattedAlgorithm = {
      ...algorithm,
      tags: JSON.parse(algorithm.tags || '[]')
    }

    return NextResponse.json(formattedAlgorithm)
  } catch (error) {
    console.error('Error updating algorithm:', error)
    return NextResponse.json(
      { error: 'Failed to update algorithm' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    await db.algorithm.delete({
      where: { id }
    })

    return NextResponse.json({ message: 'Algorithm deleted successfully' })
  } catch (error) {
    console.error('Error deleting algorithm:', error)
    return NextResponse.json(
      { error: 'Failed to delete algorithm' },
      { status: 500 }
    )
  }
}