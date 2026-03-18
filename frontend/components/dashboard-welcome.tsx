'use client'

import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default function DashboardWelcome() {
  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back, Friend!</h1>
          <p className="text-gray-400">Create a new group or join existing ones to find your perfect hangout</p>
        </div>
        <Link href="/group/create">
          <Button className="h-12 px-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-purple-500/50 transition-all whitespace-nowrap">
            <Plus className="w-5 h-5 mr-2" />
            Create New Group
          </Button>
        </Link>
      </div>
    </div>
  )
}
