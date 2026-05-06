import { useState } from 'react'
import { Phone, MessageSquare, Video, Filter, Clock } from 'lucide-react'

const typeConfig = {
  Call: { Icon: Phone, color: 'text-[#244D3F]', bg: 'bg-[#244D3F]/10', border: 'border-[#244D3F]/20' },
  Text: { Icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  Video: { Icon: Video, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200' },
}

const filters = ['All', 'Call', 'Text', 'Video']

export default function Timeline({ timeline }) {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? timeline : timeline.filter(e => e.type === active)

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900">Timeline</h1>
        {/* Filter */}
        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
          <Filter size={14} className="text-gray-400 ml-2" />
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                active === f ? 'bg-[#244D3F] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center gap-3">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
            <Clock size={28} className="text-gray-300" />
          </div>
          <p className="text-gray-400 font-medium">No interactions logged yet</p>
          <p className="text-gray-300 text-sm">Visit a friend's page and click Call, Text, or Video to start.</p>
        </div>
      ) : (
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-100" />

          <div className="flex flex-col gap-4">
            {filtered.map((entry) => {
              const cfg = typeConfig[entry.type] || typeConfig.Call
              const { Icon } = cfg
              const date = new Date(entry.date)
              return (
                <div key={entry.id} className="flex items-start gap-4 relative pl-16">
                  {/* Icon bubble */}
                  <div className={`absolute left-0 w-12 h-12 rounded-full ${cfg.bg} border ${cfg.border} flex items-center justify-center shadow-sm`}>
                    <Icon size={18} className={cfg.color} />
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{entry.title}</p>
                        <p className={`text-xs font-medium mt-0.5 ${cfg.color}`}>{entry.type}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-xs text-gray-400">{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                        <p className="text-xs text-gray-300">{date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
