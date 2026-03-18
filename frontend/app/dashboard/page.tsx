'use client'

import DashboardHeader from '@/components/dashboard-header'
import DashboardWelcome from '@/components/dashboard-welcome'
import GroupCard from '@/components/group-card'
import { Card } from '@/components/ui/card'

// Dummy data
const groups = [
  {
    id: '1',
    name: 'Weekend Squad',
    members: 5,
    mood: 'Party',
    color: 'purple'
  },
  {
    id: '2',
    name: 'Brunch Crew',
    members: 3,
    mood: 'Food',
    color: 'pink'
  },
  {
    id: '3',
    name: 'Nature Lovers',
    members: 4,
    mood: 'Nature',
    color: 'green'
  },
  {
    id: '4',
    name: 'Movie Night',
    members: 6,
    mood: 'Chill',
    color: 'cyan'
  },
  {
    id: '5',
    name: 'Adventure Seekers',
    members: 7,
    mood: 'Adventure',
    color: 'orange'
  },
  {
    id: '6',
    name: 'Date Night',
    members: 2,
    mood: 'Romantic',
    color: 'red'
  }
]

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <DashboardHeader />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <DashboardWelcome />

        {/* Groups Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">Your Groups</h2>
          
          {groups.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map((group) => (
                <GroupCard
                  key={group.id}
                  id={group.id}
                  name={group.name}
                  members={group.members}
                  mood={group.mood}
                  color={group.color}
                />
              ))}
            </div>
          ) : (
            <Card className="p-12 bg-card border-border text-center glassmorphism">
              <p className="text-gray-400 mb-4">No groups yet. Create one to get started!</p>
            </Card>
          )}
        </div>
      </div>
    </main>
  )
}
