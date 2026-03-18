'use client'

import { Card } from '@/components/ui/card'
import { Brain, Users, Filter } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Suggestions',
    description: 'Our advanced AI analyzes your group\'s mood and preferences to suggest perfect hangout spots tailored to your vibe.'
  },
  {
    icon: Users,
    title: 'Group Voting System',
    description: 'All friends can share their mood preferences. Our smart algorithm combines votes to find the best consensus.'
  },
  {
    icon: Filter,
    title: 'Smart Filtering',
    description: 'Filter by budget, distance, type of venue, and more. Get results that match all your group\'s needs perfectly.'
  }
]

export default function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose VibeFinder?
          </h2>
          <p className="text-gray-400 text-lg">
            Everything you need to make group hangout decisions effortless
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-8 bg-card border-border hover:border-purple-500/50 transition-colors glassmorphism">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
