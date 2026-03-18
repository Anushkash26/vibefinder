'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Copy, Share2 } from 'lucide-react'
import { useState } from 'react'

export default function InviteSection() {
  const [copied, setCopied] = useState(false)
  const inviteLink = 'https://vibefinder.app/join/abc123xyz'

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="p-6 bg-card border-border glassmorphism mb-8">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <Share2 className="w-5 h-5" />
        Invite Friends
      </h3>

      <div className="flex gap-3 items-center">
        <div className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-gray-300 text-sm truncate">
          {inviteLink}
        </div>
        <Button
          onClick={handleCopyLink}
          className="h-10 px-4 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2"
        >
          <Copy className="w-4 h-4" />
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>

      <p className="text-xs text-gray-500 mt-3">Share this link with friends to invite them to your group</p>
    </Card>
  )
}
