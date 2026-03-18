'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function DashboardHeader() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="font-bold text-white text-lg hidden sm:inline-block group-hover:text-purple-400 transition-colors">VibeFinder</span>
          </div>
        </Link>

        <nav className="flex items-center gap-4">
          <Button variant="ghost" className="text-gray-400 hover:text-white">
            Explore
          </Button>
          <Button variant="ghost" className="text-gray-400 hover:text-white">
            Profile
          </Button>
          <Button className="h-10 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg transition-all">
            Sign Out
          </Button>
        </nav>
      </div>
    </header>
  )
}
