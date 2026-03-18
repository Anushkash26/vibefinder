'use client'

import { Card } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const moodData = [
  { name: 'Chill', votes: 3 },
  { name: 'Party', votes: 5 },
  { name: 'Nature', votes: 2 },
  { name: 'Food', votes: 4 },
  { name: 'Romantic', votes: 1 },
  { name: 'Adventure', votes: 2 }
]

export default function MoodResults() {
  const totalVotes = moodData.reduce((sum, item) => sum + item.votes, 0)
  const topMood = moodData.reduce((prev, current) => (prev.votes > current.votes) ? prev : current)

  return (
    <Card className="p-8 bg-card border-border glassmorphism">
      <h2 className="text-2xl font-bold text-white mb-2">Group Mood Consensus</h2>
      <p className="text-gray-400 mb-6">Current votes: {totalVotes} members</p>

      <div className="mb-8">
        <div className="inline-flex items-center gap-3 px-4 py-3 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
          <span className="text-2xl">🎉</span>
          <div>
            <p className="text-sm text-gray-400">Top mood</p>
            <p className="text-lg font-semibold text-white">{topMood.name}</p>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={moodData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis dataKey="name" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a2e',
              border: '1px solid #2d2d44',
              borderRadius: '8px',
              color: '#e5e7eb'
            }}
          />
          <Bar dataKey="votes" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  )
}
