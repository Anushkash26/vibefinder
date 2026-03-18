'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface GroupCardProps {
  id: string
  name: string
  members: number
  mood: string
  color: string
}

export default function GroupCard({ id, name, members, mood, color }: GroupCardProps) {
  const moodEmoji: Record<string, string> = {
    'Chill': '😎',
    'Party': '🎉',
    'Nature': '🌿',
    'Food': '🍕',
    'Romantic': '💕',
    'Adventure': '🎢'
  }

  return (
    <Card className={`p-6 bg-card border-border hover:border-${color}-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-${color}-500/20 glassmorphism cursor-pointer`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">{members} members</span>
          </div>
        </div>
        <div className={`text-3xl`}>{moodEmoji[mood] || '😊'}</div>
      </div>

      <div className="mb-4 pt-4 border-t border-white/10">
        <p className="text-xs text-gray-500 mb-2">Group Mood</p>
        <div className="flex gap-2">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-${color}-500/20 to-${color}-600/20 text-${color}-300`}>
            {mood}
          </span>
        </div>
      </div>

      <Link href={`/group/${id}`}>
        <Button className="w-full h-10 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all">
          Open Group <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </Link>
    </Card>
  )
}
