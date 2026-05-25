'use client'

import { useState } from 'react'
import { Plus, MessageSquare, Trash2, ChevronLeft, ChevronRight, Search, Sparkles, Settings, Zap, Hash, MoreHorizontal } from 'lucide-react'

interface Conversation {
  id: string
  title: string
  messages: { role: string; content: string }[]
  createdAt: Date
}

interface Props {
  conversations: Conversation[]
  activeId: string | null
  onSelect: (id: string) => void
  onNew: () => void
  onDelete: (id: string) => void
}

export default function Sidebar({ conversations, activeId, onSelect, onNew, onDelete }: Props) {
  const [collapsed, setCollapsed] = useState(false)
  const [search, setSearch] = useState('')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const filtered = conversations.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase())
  )

  const grouped = {
    today: filtered.filter(c => {
      const d = new Date(c.createdAt)
      const now = new Date()
      return d.toDateString() === now.toDateString()
    }),
    yesterday: filtered.filter(c => {
      const d = new Date(c.createdAt)
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      return d.toDateString() === yesterday.toDateString()
    }),
    older: filtered.filter(c => {
      const d = new Date(c.createdAt)
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      return d < yesterday && d.toDateString() !== yesterday.toDateString()
    }),
  }

  return (
    <div className={`h-full flex flex-col transition-all duration-300 ease-in-out ${collapsed ? 'w-16' : 'w-72'}`}
      style={{ background: 'rgba(10, 10, 15, 0.8)', borderRight: '1px solid rgba(255,255,255,0.06)' }}>
      
      {/* Logo + Toggle */}
      <div className="flex items-center justify-between p-4 pb-2">
        {!collapsed && (
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-tight">Mimo AI</h1>
              <p className="text-[10px] text-zinc-500 font-medium">v2.5 Pro</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* New Chat Button */}
      <div className={`px-3 py-2 ${collapsed ? 'px-2' : ''}`}>
        <button
          onClick={onNew}
          className={`w-full flex items-center gap-2.5 rounded-xl transition-all duration-200 ${
            collapsed ? 'p-2 justify-center' : 'px-3.5 py-2.5'
          } bg-gradient-to-r from-violet-600/20 to-indigo-600/20 hover:from-violet-600/30 hover:to-indigo-600/30 border border-violet-500/20 hover:border-violet-500/30 text-violet-300 hover:text-violet-200`}
        >
          <Plus className="w-4 h-4 flex-shrink-0" />
          {!collapsed && <span className="text-sm font-medium">New Chat</span>}
        </button>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-3 pb-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-600" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
              className="w-full bg-white/[0.03] border border-white/[0.06] rounded-lg pl-9 pr-3 py-2 text-xs text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-violet-500/30 focus:bg-white/[0.05] transition-all"
            />
          </div>
        </div>
      )}

      {/* Conversation List */}
      <div className="flex-1 overflow-y-auto px-2 pb-2">
        {Object.entries(grouped).map(([key, convs]) => {
          if (convs.length === 0) return null
          const labels: Record<string, string> = { today: 'Today', yesterday: 'Yesterday', older: 'Previous' }
          return (
            <div key={key} className="mb-2">
              {!collapsed && (
                <p className="px-3 py-1.5 text-[10px] font-semibold text-zinc-600 uppercase tracking-wider">
                  {labels[key]}
                </p>
              )}
              {convs.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => onSelect(conv.id)}
                  onMouseEnter={() => setHoveredId(conv.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex items-center gap-2.5 rounded-lg cursor-pointer transition-all duration-150 mb-0.5 ${
                    collapsed ? 'p-2 justify-center' : 'px-3 py-2'
                  } ${
                    activeId === conv.id
                      ? 'bg-white/[0.07] text-white'
                      : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300'
                  }`}
                >
                  {activeId === conv.id && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-violet-500 rounded-r-full" />
                  )}
                  <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 opacity-60" />
                  {!collapsed && (
                    <>
                      <span className="text-[13px] truncate flex-1 leading-tight">{conv.title}</span>
                      {hoveredId === conv.id && (
                        <button
                          onClick={(e) => { e.stopPropagation(); onDelete(conv.id) }}
                          className="p-1 rounded-md hover:bg-red-500/10 text-zinc-600 hover:text-red-400 transition-all"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          )
        })}
      </div>

      {/* Bottom Section */}
      {!collapsed && (
        <div className="p-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/[0.03] cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-xs font-bold text-white">
              D
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-zinc-300 truncate">Daa</p>
              <p className="text-[11px] text-zinc-600">Pro Plan</p>
            </div>
            <Settings className="w-4 h-4 text-zinc-600 hover:text-zinc-400 transition-colors" />
          </div>
        </div>
      )}
    </div>
  )
}
