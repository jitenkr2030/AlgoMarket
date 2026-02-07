import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { problem, budget, experience, timeline } = await request.json()

    if (!problem) {
      return NextResponse.json(
        { error: 'Problem description is required' },
        { status: 400 }
      )
    }

    // Get all algorithms for matching
    const algorithms = await db.algorithm.findMany({
      where: { isActive: true },
      include: {
        creator: {
          select: {
            name: true,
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
      }
    })

    // Simple keyword-based matching (in production, this would use more sophisticated NLP)
    const problemLower = problem.toLowerCase()
    const keywords = extractKeywords(problemLower)
    
    // Score algorithms based on relevance
    const scoredAlgorithms = algorithms.map(algo => {
      let score = 0
      
      // Category matching
      const categoryMatch = getCategoryMatch(keywords, algo.category)
      score += categoryMatch * 30
      
      // Title/description matching
      const textMatch = getTextMatch(keywords, algo.title, algo.description)
      score += textMatch * 25
      
      // Tag matching
      const tags = JSON.parse(algo.tags || '[]')
      const tagMatch = getTagMatch(keywords, tags)
      score += tagMatch * 20
      
      // Rating and popularity
      score += algo.averageRating * 10
      score += Math.min(algo.downloadCount / 100, 10) // Cap at 10 points
      
      // Creator reputation
      if (algo.creator.isVerified) score += 5
      score += algo.creator.reputationScore
      
      // Price preference (if budget specified)
      if (budget) {
        if (algo.price <= budget) {
          score += 15
        } else {
          score -= Math.abs(algo.price - budget) / 100
        }
      }
      
      return { ...algo, matchScore: score }
    })

    // Sort by score and return top matches
    const matches = scoredAlgorithms
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5)
      .map(({ matchScore, ...algo }) => ({
        ...algo,
        tags: JSON.parse(algo.tags || '[]'),
        matchReason: getMatchReason(keywords, algo, matchScore)
      }))

    return NextResponse.json({
      matches,
      summary: generateSummary(problem, matches)
    })
  } catch (error) {
    console.error('Error in AI matcher:', error)
    return NextResponse.json(
      { error: 'Failed to match algorithms' },
      { status: 500 }
    )
  }
}

function extractKeywords(text: string): string[] {
  // Simple keyword extraction - in production, use NLP library
  const tradingKeywords = ['trading', 'trade', 'market', 'stock', 'crypto', 'forex', 'algorithmic', 'quant']
  const mlKeywords = ['machine learning', 'ml', 'ai', 'prediction', 'classification', 'regression', 'neural', 'deep learning']
  const dataKeywords = ['data', 'cleaning', 'processing', 'etl', 'pipeline', 'transform', 'analyze']
  const securityKeywords = ['security', 'fraud', 'detection', 'authentication', 'encryption', 'cyber']
  const nlpKeywords = ['text', 'nlp', 'sentiment', 'language', 'chatbot', 'analysis']
  
  const keywords = []
  
  if (tradingKeywords.some(keyword => text.includes(keyword))) keywords.push('trading')
  if (mlKeywords.some(keyword => text.includes(keyword))) keywords.push('ml')
  if (dataKeywords.some(keyword => text.includes(keyword))) keywords.push('data')
  if (securityKeywords.some(keyword => text.includes(keyword))) keywords.push('security')
  if (nlpKeywords.some(keyword => text.includes(keyword))) keywords.push('nlp')
  
  return keywords
}

function getCategoryMatch(keywords: string[], category: string): number {
  const categoryMap: Record<string, string[]> = {
    'TRADING_FINANCE': ['trading'],
    'MACHINE_LEARNING': ['ml'],
    'DATA_PROCESSING': ['data'],
    'SECURITY_FRAUD': ['security'],
    'NLP_VISION': ['nlp']
  }
  
  const categoryKeywords = categoryMap[category] || []
  const matchCount = keywords.filter(k => categoryKeywords.includes(k)).length
  return matchCount > 0 ? 1 : 0
}

function getTextMatch(keywords: string[], title: string, description: string): number {
  const text = (title + ' ' + description).toLowerCase()
  let matches = 0
  
  keywords.forEach(keyword => {
    if (text.includes(keyword)) matches++
  })
  
  return keywords.length > 0 ? matches / keywords.length : 0
}

function getTagMatch(keywords: string[], tags: string[]): number {
  const tagMatches = tags.filter(tag => 
    keywords.some(keyword => tag.toLowerCase().includes(keyword))
  ).length
  
  return tags.length > 0 ? tagMatches / tags.length : 0
}

function getMatchReason(keywords: string[], algo: any, score: number): string {
  const reasons = []
  
  if (algo.creator.isVerified) {
    reasons.push('Verified creator')
  }
  
  if (algo.averageRating >= 4.5) {
    reasons.push('Highly rated')
  }
  
  if (algo.downloadCount > 1000) {
    reasons.push('Popular choice')
  }
  
  const categoryMatch = getCategoryMatch(keywords, algo.category)
  if (categoryMatch > 0) {
    reasons.push('Perfect category match')
  }
  
  const textMatch = getTextMatch(keywords, algo.title, algo.description)
  if (textMatch > 0.5) {
    reasons.push('Matches your requirements')
  }
  
  return reasons.slice(0, 3).join(', ') || 'Good match for your needs'
}

function generateSummary(problem: string, matches: any[]): string {
  if (matches.length === 0) {
    return `I couldn't find specific algorithms matching "${problem}". Try refining your description or browse all categories.`
  }
  
  const categories = [...new Set(matches.map(m => m.category.replace('_', ' ')))]
  const avgPrice = matches.reduce((sum, m) => sum + m.price, 0) / matches.length
  
  return `Found ${matches.length} algorithms matching "${problem}". Top categories: ${categories.join(', ')}. Average price: $${avgPrice.toFixed(0)}.`
}