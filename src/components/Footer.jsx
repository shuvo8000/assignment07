import { Users, Heart, Github, Twitter, Linkedin } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#1a3a30] text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Users size={18} />
              </div>
              <span className="font-display text-lg font-bold">KeenKeeper</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Stay connected with the people who matter most. Never let a meaningful friendship fade away.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-white/80 text-sm uppercase tracking-wider">Navigation</h4>
            <div className="flex flex-col gap-2">
              {[['/', 'Home'], ['/timeline', 'Timeline'], ['/stats', 'Stats']].map(([to, label]) => (
                <NavLink key={to} to={to} className="text-white/60 hover:text-white text-sm transition-colors">
                  {label}
                </NavLink>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-white/80 text-sm uppercase tracking-wider">Connect</h4>
            <div className="flex gap-3">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-white/40 text-xs">
          <span>© 2025 KeenKeeper. All rights reserved.</span>
          <span className="flex items-center gap-1">Made with <Heart size={12} className="text-red-400" /> to keep friendships alive</span>
        </div>
      </div>
    </footer>
  )
}
