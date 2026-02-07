import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { AlgorithmCategory } from '@prisma/client'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category') as AlgorithmCategory | null
    const search = searchParams.get('search')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const sortBy = searchParams.get('sortBy') || 'createdAt'
    const sortOrder = searchParams.get('sortOrder') || 'desc'

    const skip = (page - 1) * limit

    // Build where clause
    const where: any = {
      isActive: true,
    }

    if (category) {
      where.category = category
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { detailedDescription: { contains: search, mode: 'insensitive' } }
      ]
    }

    // Get algorithms with creator info
    const algorithms = await db.algorithm.findMany({
      where,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            avatar: true,
            isVerified: true,
            reputationScore: true
          }
        },
        _count: {
          select: {
            reviews: true,
            purchases: true
          }
        }
      },
      orderBy: {
        [sortBy]: sortOrder
      },
      skip,
      take: limit
    })

    // Get total count for pagination
    const total = await db.algorithm.count({ where })

    // Parse tags from JSON strings
    const formattedAlgorithms = algorithms.map(algo => ({
      ...algo,
      tags: JSON.parse(algo.tags || '[]')
    }))

    return NextResponse.json({
      algorithms: formattedAlgorithms,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching algorithms:', error)
    return NextResponse.json(
      { error: 'Failed to fetch algorithms' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      title,
      description,
      detailedDescription,
      category,
      tags,
      language,
      inputFormat,
      outputFormat,
      price,
      licenseType,
      codeUrl,
      apiEndpoint,
      demoUrl,
      performanceMetrics,
      creatorId,
      pricingTiers
    } = body

    // Validate required fields
    if (!title || !description || !category || !price || !creatorId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create algorithm
    const algorithm = await db.algorithm.create({
      data: {
        title,
        description,
        detailedDescription,
        category: category as AlgorithmCategory,
        tags: JSON.stringify(tags || []),
        language,
        inputFormat,
        outputFormat,
        price: parseFloat(price),
        licenseType,
        codeUrl,
        apiEndpoint,
        demoUrl,
        performanceMetrics,
        creatorId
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

    // Create pricing tiers if provided
    if (pricingTiers && pricingTiers.length > 0) {
      await db.pricingTier.createMany({
        data: pricingTiers.map((tier: any) => ({
          algorithmId: algorithm.id,
          name: tier.name,
          price: parseFloat(tier.price),
          type: tier.type,
          features: JSON.stringify(tier.features || []),
          apiCallLimit: tier.apiCallLimit,
          duration: tier.duration
        }))
      })
    }

    // Format response
    const formattedAlgorithm = {
      ...algorithm,
      tags: JSON.parse(algorithm.tags || '[]')
    }

    return NextResponse.json(formattedAlgorithm, { status: 201 })
  } catch (error) {
    console.error('Error creating algorithm:', error)
    return NextResponse.json(
      { error: 'Failed to create algorithm' },
      { status: 500 }
    )
  }
}