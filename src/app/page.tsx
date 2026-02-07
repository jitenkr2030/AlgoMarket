'use client'

import { useState } from 'react'
import { Search, TrendingUp, Brain, Shield, Zap, Users, Star, ArrowRight, Code, DollarSign, BarChart3, Lock, CheckCircle, Sparkles, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [aiProblem, setAiProblem] = useState('')
  const [aiMatches, setAiMatches] = useState<any[]>([])
  const [aiSummary, setAiSummary] = useState('')
  const [isAiLoading, setIsAiLoading] = useState(false)

  const categories = [
    { id: 'TRADING_FINANCE', name: 'Trading & Finance', icon: TrendingUp, color: 'bg-green-500' },
    { id: 'MACHINE_LEARNING', name: 'Machine Learning', icon: Brain, color: 'bg-purple-500' },
    { id: 'DATA_PROCESSING', name: 'Data Processing', icon: BarChart3, color: 'bg-blue-500' },
    { id: 'SECURITY_FRAUD', name: 'Security & Fraud', icon: Shield, color: 'bg-red-500' },
    { id: 'OPTIMIZATION_SCHEDULING', name: 'Optimization', icon: Zap, color: 'bg-yellow-500' },
    { id: 'ANALYTICS_FORECASTING', name: 'Analytics', icon: BarChart3, color: 'bg-indigo-500' },
    { id: 'NLP_VISION', name: 'NLP & Vision', icon: Brain, color: 'bg-pink-500' },
    { id: 'GENERAL', name: 'General', icon: Code, color: 'bg-gray-500' }
  ]

  const featuredAlgorithms = [
    {
      id: '1',
      title: 'Crypto Trading Bot Pro',
      description: 'Advanced algorithmic trading strategy for cryptocurrency markets',
      category: 'TRADING_FINANCE',
      price: 299,
      rating: 4.8,
      reviews: 127,
      creator: 'QuantLabs',
      verified: true
    },
    {
      id: '2', 
      title: 'Sentiment Analysis API',
      description: 'Real-time sentiment analysis for social media and news',
      category: 'NLP_VISION',
      price: 49,
      rating: 4.6,
      reviews: 89,
      creator: 'AI Solutions',
      verified: true
    },
    {
      id: '3',
      title: 'Fraud Detection System',
      description: 'Machine learning powered fraud detection for e-commerce',
      category: 'SECURITY_FRAUD',
      price: 199,
      rating: 4.9,
      reviews: 203,
      creator: 'SecureAI',
      verified: true
    }
  ]

  const stats = [
    { label: 'Algorithms', value: '2,847', icon: Code },
    { label: 'Active Users', value: '12.5K', icon: Users },
    { label: 'Total Revenue', value: '$1.2M', icon: DollarSign },
    { label: 'Success Rate', value: '98.5%', icon: CheckCircle }
  ]

  const findAiMatches = async () => {
    if (!aiProblem.trim()) return
    
    setIsAiLoading(true)
    try {
      const response = await fetch('/api/ai/matcher', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ problem: aiProblem })
      })
      
      const data = await response.json()
      setAiMatches(data.matches || [])
      setAiSummary(data.summary || '')
    } catch (error) {
      console.error('AI matcher error:', error)
    } finally {
      setIsAiLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Code className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">AlgoMarket</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#browse" className="text-muted-foreground hover:text-foreground transition">Browse</a>
            <a href="#sell" className="text-muted-foreground hover:text-foreground transition">Sell</a>
            <a href="#features" className="text-muted-foreground hover:text-foreground transition">Features</a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition">Pricing</a>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="ghost">Sign In</Button>
            <Button>Get Started</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-4">
            🚀 Turn algorithms into assets
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Buy & Sell Premium Algorithms
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            The marketplace where developers, quants, and AI builders monetize their code. 
            Test before buying, use via API, and earn passive income.
          </p>
          
          <Tabs defaultValue="search" className="max-w-2xl mx-auto mb-8">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="search">Search</TabsTrigger>
              <TabsTrigger value="ai">AI Matcher</TabsTrigger>
            </TabsList>
            
            <TabsContent value="search" className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search for trading algorithms, ML models, data processing..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 text-lg h-12"
                />
                <Button className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  Search
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="ai" className="space-y-4">
              <div className="text-left space-y-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  <span className="font-medium">AI-Powered Algorithm Matcher</span>
                </div>
                <Textarea
                  placeholder="Describe your problem and I'll find the perfect algorithms for you... (e.g., 'I need a fraud detection system for my e-commerce site')"
                  value={aiProblem}
                  onChange={(e) => setAiProblem(e.target.value)}
                  className="min-h-[100px]"
                />
                <Button onClick={findAiMatches} disabled={isAiLoading || !aiProblem.trim()}>
                  {isAiLoading ? 'Finding Matches...' : 'Find Algorithms'}
                  <Sparkles className="ml-2 w-4 h-4" />
                </Button>
                
                {aiSummary && (
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <p className="text-sm">{aiSummary}</p>
                  </div>
                )}
                
                {aiMatches.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="font-medium">AI Recommended Algorithms:</h3>
                    {aiMatches.map((match) => (
                      <Card key={match.id} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="font-medium">{match.title}</h4>
                              {match.isVerified && (
                                <CheckCircle className="w-4 h-4 text-green-500" />
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{match.description}</p>
                            <div className="flex items-center space-x-4 text-sm">
                              <span className="font-medium">${match.price}</span>
                              <div className="flex items-center space-x-1">
                                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                <span>{match.averageRating.toFixed(1)}</span>
                              </div>
                              <Badge variant="outline" className="text-xs">
                                {match.matchReason}
                              </Badge>
                            </div>
                          </div>
                          <Button size="sm">View</Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              <a href="/browse">Browse Algorithms</a>
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Start Selling
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-2">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="browse" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Browse by Category</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find algorithms for every use case, from trading strategies to AI models
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Card key={category.id} className="hover:shadow-lg transition-shadow cursor-pointer group">
                <CardContent className="p-6 text-center">
                  <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold">{category.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Algorithms */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Featured Algorithms</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Top-performing algorithms verified by our community
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredAlgorithms.map((algo) => (
              <Card key={algo.id} className="hover:shadow-lg transition-shadow group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Badge variant="secondary" className="text-xs">
                      {algo.category.replace('_', ' ')}
                    </Badge>
                    {algo.verified && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition">
                    {algo.title}
                  </CardTitle>
                  <CardDescription>{algo.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{algo.rating}</span>
                      <span className="text-sm text-muted-foreground">({algo.reviews})</span>
                    </div>
                    <div className="font-bold text-lg">${algo.price}</div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">by {algo.creator}</span>
                    <Button size="sm">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose AlgoMarket?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The most trusted platform for algorithm trading and AI solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle>Verified Algorithms</CardTitle>
                <CardDescription>
                  Every algorithm is tested and verified for performance and security
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle>Test Before Buying</CardTitle>
                <CardDescription>
                  Try algorithms in our sandbox environment before making a purchase
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <DollarSign className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle>Earn Passive Income</CardTitle>
                <CardDescription>
                  Monetize your algorithms and earn recurring revenue from your code
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="sell" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Monetize Your Algorithms?</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of developers earning passive income from their code
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Start Selling
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 border-white text-white hover:bg-white hover:text-blue-600">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl">AlgoMarket</span>
              </div>
              <p className="text-muted-foreground">
                Turn algorithms into assets. Buy, sell, and license premium algorithms.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Marketplace</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Browse Algorithms</a></li>
                <li><a href="#" className="hover:text-foreground">Sell Your Code</a></li>
                <li><a href="#" className="hover:text-foreground">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground">API Access</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Documentation</a></li>
                <li><a href="#" className="hover:text-foreground">API Reference</a></li>
                <li><a href="#" className="hover:text-foreground">Tutorials</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">About</a></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 AlgoMarket. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}