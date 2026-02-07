import { NextResponse } from 'next/server'

const categories = [
  { id: 'TRADING_FINANCE', name: 'Trading & Finance', description: 'Algorithmic trading strategies, financial models, and market analysis tools', icon: 'TrendingUp', color: 'bg-green-500' },
  { id: 'MACHINE_LEARNING', name: 'Machine Learning', description: 'ML models, neural networks, and predictive algorithms', icon: 'Brain', color: 'bg-purple-500' },
  { id: 'DATA_PROCESSING', name: 'Data Processing', description: 'Data cleaning, transformation, and ETL algorithms', icon: 'BarChart3', color: 'bg-blue-500' },
  { id: 'SECURITY_FRAUD', name: 'Security & Fraud', description: 'Security algorithms, fraud detection, and cybersecurity tools', icon: 'Shield', color: 'bg-red-500' },
  { id: 'OPTIMIZATION_SCHEDULING', name: 'Optimization & Scheduling', description: 'Optimization algorithms, scheduling, and resource management', icon: 'Zap', color: 'bg-yellow-500' },
  { id: 'ANALYTICS_FORECASTING', name: 'Analytics & Forecasting', description: 'Data analytics, forecasting, and business intelligence', icon: 'BarChart3', color: 'bg-indigo-500' },
  { id: 'NLP_VISION', name: 'NLP & Vision', description: 'Natural language processing and computer vision algorithms', icon: 'Brain', color: 'bg-pink-500' },
  { id: 'GENERAL', name: 'General', description: 'General purpose algorithms and utilities', icon: 'Code', color: 'bg-gray-500' }
]

export async function GET() {
  return NextResponse.json({ categories })
}