import { useState, useEffect } from 'react'
import { UserPlus, Users, AlertCircle, Clock, CheckCircle } from 'lucide-react'
import FriendCard from '../components/FriendCard'
import friendsData from '../data/friends.json'

export default function Home({ showToast }) {
  const [friends, setFriends] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate async fetch
    const timer = setTimeout(() => {
      setFriends(friendsData)
      setLoading(false)
    }, 1200)
    return () => clearTimeout(timer)
  }, [])

  const overdue = friends.filter(f => f.status === 'overdue').length
  const almostDue = friends.filter(f => f.status === 'almost due').length
  const onTrack = friends.filter(f => f.status === 'on-track').length

  const summaryCards = [
    { label: 'Total Friends', value: friends.length, Icon: Users, color: 'text-[#244D3F]', bg: 'bg-[#244D3F]/10' },
    { label: 'Overdue', value: overdue, Icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
    { label: 'Almost Due', value: almostDue, Icon: Clock, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'On Track', value: onTrack, Icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  ]

  return (
    <div>
      {/* Banner */}
      <section className="bg-[#244D3F] text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-3">
            Friends to keep close in your life
          </h1>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Track your connections. Never let a meaningful friendship slip through the cracks.
          </p>
          <button
            onClick={() => showToast('Feature coming soon — Add a Friend!', 'info')}
            className="inline-flex items-center gap-2 bg-white text-[#244D3F] font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
          >
            <UserPlus size={18} />
            Add a Friend
          </button>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
            {summaryCards.map(({ label, value, Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-2xl p-5 text-left shadow-sm">
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                  <Icon size={20} className={color} />
                </div>
                <div className={`text-3xl font-bold ${color} mb-0.5`}>{loading ? '—' : value}</div>
                <div className="text-gray-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Friends Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Your Friends</h2>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <div className="spinner" />
            <p className="text-gray-500 text-sm">Loading your friends...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {friends.map(friend => (
              <FriendCard key={friend.id} friend={friend} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
