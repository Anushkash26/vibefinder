'use client'

import DashboardHeader from '@/components/dashboard-header'
import InviteSection from '@/components/invite-section'
import MoodSelector from '@/components/mood-selector'
import MoodResults from '@/components/mood-results'
import AISuggestionCard from '@/components/ai-suggestion-card'
import AIChat from '@/components/ai-chat'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function GroupPage({ params }: { params: { id: string } }) {
  const groupName = 'Weekend Squad'

  return (
    <main className="min-h-screen bg-background">
      <DashboardHeader />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-6 text-gray-400 hover:text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Groups
          </Button>
        </Link>

        {/* Group Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">{groupName}</h1>
          <p className="text-gray-400">Group ID: {params.id}</p>
        </div>

        {/* Invite Section */}
        <InviteSection />

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div>
            <MoodSelector />
          </div>

          {/* Right Column */}
          <div>
            <MoodResults />
          </div>
        </div>

        {/* AI Suggestion */}
        <div className="mt-8">
          <AISuggestionCard />
        </div>

        {/* AI Chat Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-white mb-6">Chat with VibeFinder AI</h2>
          <AIChat />
        </div>
      </div>
    </main>
  )
}
