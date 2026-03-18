'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Star, MapPin, DollarSign, Heart, Map } from 'lucide-react'
import { useState } from 'react'

export default function AISuggestionCard() {
  const [isSaved, setIsSaved] = useState(false)

  const suggestion = {
    name: 'Luna Park Cafe & Garden',
    description: 'A trendy outdoor cafe with rooftop garden views, featuring farm-to-table cuisine and vibrant party atmosphere perfect for group hangouts.',
    rating: 4.8,
    reviews: 342,
    budget: 'Moderate',
    distance: '2.3 km away',
    tags: ['Outdoor', 'Food', 'Party Vibe']
  }

  return (
    <Card className="p-8 bg-card border-border glassmorphism">
      <div className="flex justify-between items-start mb-6">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white mb-2">{suggestion.name}</h3>
          <div className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {suggestion.distance}
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              {suggestion.rating} ({suggestion.reviews} reviews)
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsSaved(!isSaved)}
          className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        >
          <Heart className={`w-5 h-5 ${isSaved ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`} />
        </button>
      </div>

      <p className="text-gray-300 mb-6 leading-relaxed">
        {suggestion.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-6">
        {suggestion.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border border-purple-500/30">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3 mb-6 p-4 rounded-lg bg-white/5">
        <DollarSign className="w-5 h-5 text-cyan-400" />
        <span className="text-gray-300">Budget: <span className="text-white font-semibold">{suggestion.budget}</span></span>
      </div>

      <div className="flex gap-3">
        <Button className="flex-1 h-11 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2">
          <Map className="w-5 h-5" />
          View on Map
        </Button>
        <Button className="flex-1 h-11 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors border border-white/20">
          Get More Suggestions
        </Button>
      </div>
    </Card>
  )
}
