'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="min-h-screen gradient-bg flex items-center justify-center px-4 py-20">
      <div className="max-w-4xl w-full mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full glassmorphism">
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-sm text-gray-300">Powered by AI Intelligence</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Find the Perfect<br />
          <span className="gradient-primary bg-clip-text text-transparent">Hangout Based on Your Mood</span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Let AI analyze your group vibe and suggest the best places near you. Make group decisions easier than ever.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/dashboard">
            <Button className="w-full sm:w-auto h-12 px-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-purple-500/50 transition-all">
              Create Group
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" className="w-full sm:w-auto h-12 px-8 border-white/20 text-white hover:bg-white/10 rounded-full font-semibold">
              Join Group <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Social Proof */}
        <p className="text-gray-400 text-sm">Trusted by 5000+ friends worldwide</p>
      </div>
    </section>
  )
}
