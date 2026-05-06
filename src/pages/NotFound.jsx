import { useNavigate } from 'react-router-dom'
import { Home, AlertTriangle } from 'lucide-react'

export default function NotFound() {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center gap-5">
      <div className="w-20 h-20 bg-[#244D3F]/10 rounded-full flex items-center justify-center">
        <AlertTriangle size={36} className="text-[#244D3F]" />
      </div>
      <div>
        <h1 className="font-display text-6xl font-bold text-gray-900 mb-2">404</h1>
        <p className="text-gray-500 text-lg mb-1">Page not found</p>
        <p className="text-gray-400 text-sm">The page you're looking for doesn't exist.</p>
      </div>
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 bg-[#244D3F] text-white font-semibold px-6 py-3 rounded-xl hover:bg-[#2d6352] transition-colors shadow-sm"
      >
        <Home size={18} />
        Back to Home
      </button>
    </div>
  )
}
