'use client'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useState } from 'react'

const moods = [
  { label: 'Chill', emoji: '😎' },
  { label: 'Party', emoji: '🎉' },
  { label: 'Nature', emoji: '🌿' },
  { label: 'Food', emoji: '🍕' },
  { label: 'Romantic', emoji: '💕' },
  { label: 'Adventure', emoji: '🎢' }
]

export default function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null)
  const [vibeDescription, setVibeDescription] = useState('')

  const handleSubmit = () => {
    console.log('Mood submitted:', { selectedMood, vibeDescription })
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-8 glassmorphism">
      <h2 className="text-2xl font-bold text-white mb-6">What's Your Vibe?</h2>

      {/* Mood Selection */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-300 mb-4">Select your mood</label>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {moods.map((mood) => (
            <button
              key={mood.label}
              onClick={() => setSelectedMood(mood.label)}
              className={`p-4 rounded-xl transition-all duration-300 flex flex-col items-center gap-2 ${
                selectedMood === mood.label
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 shadow-lg shadow-purple-500/50'
                  : 'bg-white/10 border border-white/20 hover:border-purple-500/50 hover:shadow-lg'
              }`}
            >
              <span className="text-2xl">{mood.emoji}</span>
              <span className="text-xs text-white font-medium">{mood.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Vibe Description */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-300 mb-3">Describe your vibe (optional)</label>
        <Textarea
          placeholder="e.g., We're looking for something outdoorsy but also want good food nearby..."
          value={vibeDescription}
          onChange={(e) => setVibeDescription(e.target.value)}
          className="bg-white/10 border-white/20 text-white placeholder-gray-500 rounded-xl resize-none focus:border-purple-500 focus:ring-0"
          rows={4}
        />
      </div>

      {/* Submit Button */}
      <Button
        onClick={handleSubmit}
        disabled={!selectedMood}
        className="w-full h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Submit Your Mood
      </Button>
    </div>
  )
}
