import { useParams, useNavigate } from 'react-router-dom'
import { Phone, MessageSquare, Video, Archive, Trash2, AlarmClock, Edit2, ArrowLeft, Calendar, Target, Clock } from 'lucide-react'
import friendsData from '../data/friends.json'

const statusConfig = {
  overdue: { badge: 'bg-red-500', label: 'Overdue' },
  'almost due': { badge: 'bg-orange-500', label: 'Almost Due' },
  'on-track': { badge: 'bg-green-500', label: 'On Track' },
}

export default function FriendDetail({ addTimelineEntry, showToast }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const friend = friendsData.find(f => f.id === Number(id))

  if (!friend) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-gray-500 text-lg">Friend not found.</p>
        <button onClick={() => navigate('/')} className="text-[#244D3F] font-medium hover:underline">← Go Home</button>
      </div>
    )
  }

  const cfg = statusConfig[friend.status] || statusConfig['on-track']

  const handleCheckIn = (type) => {
    const entry = {
      id: Date.now(),
      date: new Date().toISOString(),
      type,
      title: `${type} with ${friend.name}`,
      friendId: friend.id,
    }
    addTimelineEntry(entry)
    showToast(`${type} with ${friend.name} logged to timeline!`, 'success')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Back */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-gray-500 hover:text-[#244D3F] text-sm mb-6 transition-colors"
      >
        <ArrowLeft size={16} /> Back to Friends
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT — Friend Info Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
            <img
              src={friend.picture}
              alt={friend.name}
              className="w-24 h-24 rounded-full object-cover mx-auto mb-4 ring-4 ring-[#244D3F]/10"
            />
            <h1 className="font-display text-2xl font-bold text-gray-900 text-center mb-2">{friend.name}</h1>

            <div className="flex justify-center mb-4">
              <span className={`${cfg.badge} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                {cfg.label}
              </span>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 justify-center mb-4">
              {friend.tags.map(tag => (
                <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-full border border-gray-200">
                  {tag}
                </span>
              ))}
            </div>

            {/* Bio */}
            <p className="text-gray-500 text-sm leading-relaxed text-center mb-4">{friend.bio}</p>

            {/* Email */}
            <a href={`mailto:${friend.email}`} className="block text-center text-[#244D3F] text-sm hover:underline mb-6">
              {friend.email}
            </a>

            <div className="border-t border-gray-100 pt-4 flex flex-col gap-2">
              <button className="w-full flex items-center justify-center gap-2 text-sm font-medium py-2.5 px-4 rounded-xl border border-gray-200 text-gray-600 hover:border-[#244D3F]/40 hover:bg-[#244D3F]/5 transition-all">
                <AlarmClock size={15} /> Snooze 2 Weeks
              </button>
              <button className="w-full flex items-center justify-center gap-2 text-sm font-medium py-2.5 px-4 rounded-xl border border-gray-200 text-gray-600 hover:border-orange-300 hover:bg-orange-50 transition-all">
                <Archive size={15} /> Archive
              </button>
              <button className="w-full flex items-center justify-center gap-2 text-sm font-medium py-2.5 px-4 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 transition-all">
                <Trash2 size={15} /> Delete
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT — Stats, Goal, Check-In */}
        <div className="lg:col-span-2 flex flex-col gap-5">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Days Since Contact', value: friend.days_since_contact, Icon: Clock, color: 'text-[#244D3F]', bg: 'bg-[#244D3F]/10' },
              { label: 'Goal (days)', value: friend.goal, Icon: Target, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Next Due Date', value: friend.next_due_date, Icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50' },
            ].map(({ label, value, Icon, color, bg }) => (
              <div key={label} className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
                <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center mb-3`}>
                  <Icon size={18} className={color} />
                </div>
                <div className={`font-bold text-lg ${color} mb-0.5`}>{value}</div>
                <div className="text-gray-400 text-xs">{label}</div>
              </div>
            ))}
          </div>

          {/* Relationship Goal */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-800">Relationship Goal</h3>
              <button className="flex items-center gap-1.5 text-sm text-[#244D3F] border border-[#244D3F]/30 px-3 py-1.5 rounded-lg hover:bg-[#244D3F]/5 transition-colors">
                <Edit2 size={13} /> Edit
              </button>
            </div>
            <p className="text-gray-500 text-sm mb-3">
              You aim to contact <strong className="text-gray-800">{friend.name}</strong> at least every{' '}
              <strong className="text-[#244D3F]">{friend.goal} days</strong>.
            </p>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  friend.status === 'overdue' ? 'bg-red-500' :
                  friend.status === 'almost due' ? 'bg-orange-500' : 'bg-green-500'
                }`}
                style={{ width: `${Math.min((friend.days_since_contact / friend.goal) * 100, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>0 days</span>
              <span>{friend.goal} days</span>
            </div>
          </div>

          {/* Quick Check-In */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-1">Quick Check-In</h3>
            <p className="text-gray-400 text-sm mb-4">Log an interaction with {friend.name}</p>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleCheckIn('Call')}
                className="flex flex-col items-center gap-2 py-4 rounded-xl border-2 border-[#244D3F]/20 text-[#244D3F] hover:bg-[#244D3F] hover:text-white transition-all group"
              >
                <Phone size={22} />
                <span className="text-sm font-medium">Call</span>
              </button>
              <button
                onClick={() => handleCheckIn('Text')}
                className="flex flex-col items-center gap-2 py-4 rounded-xl border-2 border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white transition-all"
              >
                <MessageSquare size={22} />
                <span className="text-sm font-medium">Text</span>
              </button>
              <button
                onClick={() => handleCheckIn('Video')}
                className="flex flex-col items-center gap-2 py-4 rounded-xl border-2 border-purple-200 text-purple-600 hover:bg-purple-600 hover:text-white transition-all"
              >
                <Video size={22} />
                <span className="text-sm font-medium">Video</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
