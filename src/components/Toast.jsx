import { X, CheckCircle, Info } from 'lucide-react'

export default function Toast({ toasts, removeToast }) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-enter flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl min-w-[280px] max-w-sm"
          style={{
            background: toast.type === 'success' ? '#244D3F' : toast.type === 'info' ? '#1e40af' : '#dc2626',
            color: 'white',
          }}
        >
          <CheckCircle size={18} className="flex-shrink-0 opacity-90" />
          <span className="text-sm font-medium flex-1">{toast.message}</span>
          <button
            onClick={() => removeToast(toast.id)}
            className="opacity-70 hover:opacity-100 transition-opacity"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  )
}
