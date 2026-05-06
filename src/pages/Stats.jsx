import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Phone, MessageSquare, Video, BarChart2 } from 'lucide-react'

const COLORS = ['#244D3F', '#3b82f6', '#9333ea']

export default function Stats({ timeline }) {
  const counts = { Call: 0, Text: 0, Video: 0 }
  timeline.forEach(e => { if (counts[e.type] !== undefined) counts[e.type]++ })

  const data = [
    { name: 'Call', value: counts.Call },
    { name: 'Text', value: counts.Text },
    { name: 'Video', value: counts.Video },
  ].filter(d => d.value > 0)

  const summaryCards = [
    { label: 'Total Calls', value: counts.Call, Icon: Phone, color: 'text-[#244D3F]', bg: 'bg-[#244D3F]/10' },
    { label: 'Total Texts', value: counts.Text, Icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Video', value: counts.Video, Icon: Video, color: 'text-purple-600', bg: 'bg-purple-50' },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="font-display text-3xl font-bold text-gray-900 mb-8">Friendship Analytics</h1>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {summaryCards.map(({ label, value, Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <div className={`text-3xl font-bold ${color} mb-0.5`}>{value}</div>
            <div className="text-gray-400 text-sm">{label}</div>
          </div>
        ))}
      </div>

      {/* Pie Chart */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <h2 className="font-semibold text-gray-800 mb-6 flex items-center gap-2">
          <BarChart2 size={18} className="text-[#244D3F]" />
          By Interaction Type
        </h2>

        {data.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <BarChart2 size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-400 font-medium">No data yet</p>
            <p className="text-gray-300 text-sm">Log some check-ins on friend pages to see analytics.</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={130}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={true}
              >
                {data.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [value, 'Interactions']} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
