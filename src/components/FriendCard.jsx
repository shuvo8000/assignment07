import { useNavigate } from 'react-router-dom'
import { Clock, Tag } from 'lucide-react'

const statusConfig = {
  overdue: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-500', label: 'Overdue', dot: 'bg-red-500' },
  'almost due': { bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-500', label: 'Almost Due', dot: 'bg-orange-500' },
  'on-track': { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-500', label: 'On Track', dot: 'bg-green-500' },
}

export default function FriendCard({ friend }) {
  const navigate = useNavigate()
  const cfg = statusConfig[friend.status] || statusConfig['on-track']

  return (
    <div
      onClick={() => navigate(`/friend/${friend.id}`)}
      className={`cursor-pointer rounded-2xl border ${cfg.border} ${cfg.bg} p-5 transition-all hover:shadow-md hover:-translate-y-0.5 group`}
    >
      {/* Top: photo + status badge */}
      <div className="flex items-start justify-between mb-3">
        <img
          src={friend.picture}
          alt={friend.name}
          className="w-14 h-14 rounded-full object-cover ring-2 ring-white shadow-sm"
        />
        <span className={`${cfg.badge} text-white text-xs px-2.5 py-1 rounded-full font-medium`}>
          {cfg.label}
        </span>
      </div>

      {/* Name */}
      <h3 className="font-semibold text-gray-900 text-sm mb-1 group-hover:text-[#244D3F] transition-colors">
        {friend.name}
      </h3>

      {/* Days since contact */}
      <div className="flex items-center gap-1.5 text-gray-500 text-xs mb-3">
        <Clock size={12} />
        <span>{friend.days_since_contact} days ago</span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {friend.tags.map(tag => (
          <span
            key={tag}
            className="bg-white text-gray-600 border border-gray-200 text-xs px-2 py-0.5 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
