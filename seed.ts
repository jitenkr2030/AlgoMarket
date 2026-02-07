import { db } from '@/lib/db'
import { AlgorithmCategory, LicenseType, PricingType, PurchaseStatus } from '@prisma/client'

async function seedDatabase() {
  try {
    // Create sample users
    const users = await Promise.all([
      db.user.create({
        data: {
          email: 'quantlabs@example.com',
          name: 'QuantLabs',
          bio: 'Leading quantitative trading firm with 10+ years of experience',
          isVerified: true,
          reputationScore: 4.8
        }
      }),
      db.user.create({
        data: {
          email: 'aisolutions@example.com',
          name: 'AI Solutions',
          bio: 'Cutting-edge AI and machine learning solutions',
          isVerified: true,
          reputationScore: 4.6
        }
      }),
      db.user.create({
        data: {
          email: 'secureai@example.com',
          name: 'SecureAI',
          bio: 'Cybersecurity and fraud detection specialists',
          isVerified: true,
          reputationScore: 4.9
        }
      }),
      db.user.create({
        data: {
          email: 'datapro@example.com',
          name: 'DataPro Analytics',
          bio: 'Data processing and analytics experts',
          isVerified: false,
          reputationScore: 4.2
        }
      })
    ])

    // Create sample algorithms
    const algorithms = await Promise.all([
      db.algorithm.create({
        data: {
          title: 'Crypto Trading Bot Pro',
          description: 'Advanced algorithmic trading strategy for cryptocurrency markets with machine learning predictions',
          detailedDescription: 'This sophisticated trading bot uses advanced machine learning algorithms to analyze market trends, sentiment analysis, and technical indicators to make profitable trading decisions in cryptocurrency markets. Features include risk management, portfolio rebalancing, and real-time market data processing.',
          category: AlgorithmCategory.TRADING_FINANCE,
          tags: JSON.stringify(['crypto', 'trading', 'machine-learning', 'bitcoin', 'ethereum']),
          language: 'Python',
          inputFormat: JSON.stringify({
            type: 'object',
            properties: {
              symbol: { type: 'string' },
              timeframe: { type: 'string' },
              risk_level: { type: 'number' }
            }
          }),
          outputFormat: JSON.stringify({
            type: 'object',
            properties: {
              action: { type: 'string' },
              confidence: { type: 'number' },
              position_size: { type: 'number' }
            }
          }),
          price: 299,
          licenseType: LicenseType.ONE_TIME,
          codeUrl: 'https://github.com/example/crypto-trading-bot',
          apiEndpoint: 'https://api.example.com/crypto-trader',
          demoUrl: 'https://demo.example.com/crypto-trader',
          isVerified: true,
          isActive: true,
          downloadCount: 1247,
          viewCount: 5432,
          averageRating: 4.8,
          totalReviews: 127,
          performanceMetrics: JSON.stringify({
            backtest_return: '34.2%',
            sharpe_ratio: 1.8,
            max_drawdown: '-12.3%',
            win_rate: '68.4%'
          }),
          creatorId: users[0].id
        }
      }),
      db.algorithm.create({
        data: {
          title: 'Sentiment Analysis API',
          description: 'Real-time sentiment analysis for social media, news, and customer reviews',
          detailedDescription: 'Powerful sentiment analysis API that processes text data from various sources including social media posts, news articles, and customer reviews. Uses advanced NLP techniques to provide accurate sentiment scores, emotion detection, and entity recognition.',
          category: AlgorithmCategory.NLP_VISION,
          tags: JSON.stringify(['sentiment', 'nlp', 'api', 'real-time', 'social-media']),
          language: 'Python',
          inputFormat: JSON.stringify({
            type: 'object',
            properties: {
              text: { type: 'string' },
              language: { type: 'string' },
              context: { type: 'string' }
            }
          }),
          outputFormat: JSON.stringify({
            type: 'object',
            properties: {
              sentiment: { type: 'string' },
              score: { type: 'number' },
              confidence: { type: 'number' },
              emotions: { type: 'array' }
            }
          }),
          price: 49,
          licenseType: LicenseType.SUBSCRIPTION,
          codeUrl: 'https://github.com/example/sentiment-api',
          apiEndpoint: 'https://api.example.com/sentiment',
          demoUrl: 'https://demo.example.com/sentiment',
          isVerified: true,
          isActive: true,
          downloadCount: 892,
          viewCount: 3421,
          averageRating: 4.6,
          totalReviews: 89,
          performanceMetrics: JSON.stringify({
            accuracy: '94.2%',
            processing_time: '120ms',
            languages_supported: 25,
            throughput: '1000 requests/minute'
          }),
          creatorId: users[1].id
        }
      }),
      db.algorithm.create({
        data: {
          title: 'Fraud Detection System',
          description: 'Machine learning powered fraud detection for e-commerce and financial transactions',
          detailedDescription: 'Comprehensive fraud detection system that uses machine learning to identify suspicious patterns in real-time. Supports multiple transaction types, device fingerprinting, and behavioral analysis. Includes customizable risk scoring and automated decision making.',
          category: AlgorithmCategory.SECURITY_FRAUD,
          tags: JSON.stringify(['fraud', 'detection', 'machine-learning', 'security', 'e-commerce']),
          language: 'Python',
          inputFormat: JSON.stringify({
            type: 'object',
            properties: {
              transaction: { type: 'object' },
              user_profile: { type: 'object' },
              device_info: { type: 'object' }
            }
          }),
          outputFormat: JSON.stringify({
            type: 'object',
            properties: {
              risk_score: { type: 'number' },
              is_fraud: { type: 'boolean' },
              reasons: { type: 'array' },
              confidence: { type: 'number' }
            }
          }),
          price: 199,
          licenseType: LicenseType.USAGE_BASED,
          codeUrl: 'https://github.com/example/fraud-detection',
          apiEndpoint: 'https://api.example.com/fraud-detect',
          demoUrl: 'https://demo.example.com/fraud-detect',
          isVerified: true,
          isActive: true,
          downloadCount: 2156,
          viewCount: 8976,
          averageRating: 4.9,
          totalReviews: 203,
          performanceMetrics: JSON.stringify({
            detection_rate: '98.7%',
            false_positive_rate: '0.8%',
            response_time: '50ms',
            accuracy: '99.2%'
          }),
          creatorId: users[2].id
        }
      }),
      db.algorithm.create({
        data: {
          title: 'Data Cleaning Pipeline',
          description: 'Automated data cleaning and preprocessing pipeline for messy datasets',
          detailedDescription: 'Intelligent data cleaning pipeline that automatically detects and handles missing values, outliers, duplicates, and formatting issues. Supports multiple data formats and provides detailed cleaning reports.',
          category: AlgorithmCategory.DATA_PROCESSING,
          tags: JSON.stringify(['data-cleaning', 'preprocessing', 'automation', 'etl', 'quality']),
          language: 'Python',
          inputFormat: JSON.stringify({
            type: 'object',
            properties: {
              data_file: { type: 'string' },
              cleaning_options: { type: 'object' }
            }
          }),
          outputFormat: JSON.stringify({
            type: 'object',
            properties: {
              cleaned_data: { type: 'string' },
              cleaning_report: { type: 'object' },
              quality_score: { type: 'number' }
            }
          }),
          price: 79,
          licenseType: LicenseType.ONE_TIME,
          codeUrl: 'https://github.com/example/data-cleaner',
          apiEndpoint: 'https://api.example.com/data-clean',
          demoUrl: 'https://demo.example.com/data-clean',
          isVerified: false,
          isActive: true,
          downloadCount: 543,
          viewCount: 2341,
          averageRating: 4.3,
          totalReviews: 67,
          performanceMetrics: JSON.stringify({
            processing_speed: '1GB/minute',
            accuracy: '96.5%',
            supported_formats: ['CSV', 'JSON', 'XML', 'Parquet']
          }),
          creatorId: users[3].id
        }
      }),
      db.algorithm.create({
        data: {
          title: 'Portfolio Optimization Engine',
          description: 'Modern portfolio theory optimization with risk management and rebalancing',
          detailedDescription: 'Advanced portfolio optimization engine that uses modern portfolio theory, Monte Carlo simulations, and risk management techniques to create optimal investment portfolios. Supports multiple asset classes and custom constraints.',
          category: AlgorithmCategory.TRADING_FINANCE,
          tags: JSON.stringify(['portfolio', 'optimization', 'risk-management', 'finance', 'investing']),
          language: 'Python',
          inputFormat: JSON.stringify({
            type: 'object',
            properties: {
              assets: { type: 'array' },
              constraints: { type: 'object' },
              risk_tolerance: { type: 'number' }
            }
          }),
          outputFormat: JSON.stringify({
            type: 'object',
            properties: {
              optimal_weights: { type: 'object' },
              expected_return: { type: 'number' },
              risk_metrics: { type: 'object' }
            }
          }),
          price: 149,
          licenseType: LicenseType.SUBSCRIPTION,
          codeUrl: 'https://github.com/example/portfolio-optimizer',
          apiEndpoint: 'https://api.example.com/portfolio-opt',
          demoUrl: 'https://demo.example.com/portfolio-opt',
          isVerified: true,
          isActive: true,
          downloadCount: 789,
          viewCount: 3456,
          averageRating: 4.7,
          totalReviews: 112,
          performanceMetrics: JSON.stringify({
            optimization_time: '2.3 seconds',
            risk_adjusted_return: '1.8x',
            max_drawdown_reduction: '23%'
          }),
          creatorId: users[0].id
        }
      }),
      db.algorithm.create({
        data: {
          title: 'Image Classification Model',
          description: 'Pre-trained CNN model for image classification with custom training support',
          detailedDescription: 'State-of-the-art image classification model based on convolutional neural networks. Supports 1000+ categories, custom training on your datasets, and real-time inference. Includes model interpretability features.',
          category: AlgorithmCategory.NLP_VISION,
          tags: JSON.stringify(['image-classification', 'cnn', 'computer-vision', 'machine-learning', 'api']),
          language: 'Python',
          inputFormat: JSON.stringify({
            type: 'object',
            properties: {
              image_url: { type: 'string' },
              model_version: { type: 'string' }
            }
          }),
          outputFormat: JSON.stringify({
            type: 'object',
            properties: {
              predictions: { type: 'array' },
              confidence_scores: { type: 'array' },
              processing_time: { type: 'number' }
            }
          }),
          price: 99,
          licenseType: LicenseType.USAGE_BASED,
          codeUrl: 'https://github.com/example/image-classifier',
          apiEndpoint: 'https://api.example.com/image-classify',
          demoUrl: 'https://demo.example.com/image-classify',
          isVerified: true,
          isActive: true,
          downloadCount: 1456,
          viewCount: 6789,
          averageRating: 4.8,
          totalReviews: 189,
          performanceMetrics: JSON.stringify({
            accuracy: '97.3%',
            inference_time: '45ms',
            model_size: '45MB',
            supported_formats: ['JPEG', 'PNG', 'WebP']
          }),
          creatorId: users[1].id
        }
      })
    ])

    // Create pricing tiers for each algorithm
    for (const algorithm of algorithms) {
      await Promise.all([
        db.pricingTier.create({
          data: {
            algorithmId: algorithm.id,
            name: 'Basic',
            price: algorithm.price * 0.5,
            type: PricingType.ONE_TIME,
            features: JSON.stringify(['Basic support', '1 year updates', 'Single license']),
            duration: 365
          }
        }),
        db.pricingTier.create({
          data: {
            algorithmId: algorithm.id,
            name: 'Pro',
            price: algorithm.price,
            type: PricingType.ONE_TIME,
            features: JSON.stringify(['Priority support', 'Lifetime updates', 'Multi-license', 'API access']),
            duration: null
          }
        }),
        db.pricingTier.create({
          data: {
            algorithmId: algorithm.id,
            name: 'Enterprise',
            price: algorithm.price * 2.5,
            type: PricingType.SUBSCRIPTION_YEARLY,
            features: JSON.stringify(['24/7 support', 'Custom modifications', 'White-label option', 'Dedicated infrastructure']),
            apiCallLimit: 100000,
            duration: 365
          }
        })
      ])
    }

    // Create sample reviews
    const reviews = [
      {
        userId: users[0].id,
        algorithmId: algorithms[1].id,
        rating: 5,
        title: 'Excellent API',
        content: 'The sentiment analysis API is incredibly accurate and fast. Integration was seamless and the documentation is comprehensive.'
      },
      {
        userId: users[1].id,
        algorithmId: algorithms[0].id,
        rating: 4,
        title: 'Great trading bot',
        content: 'Solid performance with good risk management. Would love to see more customization options for the trading strategies.'
      },
      {
        userId: users[2].id,
        algorithmId: algorithms[2].id,
        rating: 5,
        title: 'Best fraud detection system',
        content: 'This system has significantly reduced our fraud losses. The machine learning model is very sophisticated and catches things we missed.'
      },
      {
        userId: users[3].id,
        algorithmId: algorithms[3].id,
        rating: 4,
        title: 'Good data cleaning tool',
        content: 'Saves us hours of manual data cleaning work. The automated detection of issues is impressive.'
      }
    ]

    await Promise.all(
      reviews.map(review => 
        db.review.create({
          data: {
            ...review,
            isVerified: true
          }
        })
      )
    )

    console.log('Database seeded successfully!')
    console.log(`Created ${users.length} users`)
    console.log(`Created ${algorithms.length} algorithms`)
    console.log(`Created ${reviews.length} reviews`)

  } catch (error) {
    console.error('Error seeding database:', error)
  }
}

// Run the seed function
seedDatabase()
  .then(() => process.exit(0))
  .catch(() => process.exit(1))