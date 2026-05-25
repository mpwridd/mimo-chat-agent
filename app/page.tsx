'use client'

import { useState, useRef, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import ChatMessage from '@/components/ChatMessage'
import ChatInput from '@/components/ChatInput'
import { Sparkles, Code, PenTool, BarChart3, Lightbulb, Globe, BookOpen, Zap, ArrowRight } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

interface Conversation {
  id: string
  title: string
  messages: Message[]
  createdAt: Date
}

const suggestions = [
  {
    icon: Code,
    title: 'Write Code',
    desc: 'Build a REST API with authentication',
    gradient: 'from-violet-500/20 to-indigo-500/20',
    border: 'border-violet-500/20',
    iconColor: 'text-violet-400',
  },
  {
    icon: PenTool,
    title: 'Create Content',
    desc: 'Draft a compelling blog post about AI',
    gradient: 'from-pink-500/20 to-rose-500/20',
    border: 'border-pink-500/20',
    iconColor: 'text-pink-400',
  },
  {
    icon: BarChart3,
    title: 'Analyze Data',
    desc: 'Find patterns in my sales dataset',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Lightbulb,
    title: 'Brainstorm',
    desc: 'Generate startup ideas for 2025',
    gradient: 'from-amber-500/20 to-orange-500/20',
    border: 'border-amber-500/20',
    iconColor: 'text-amber-400',
  },
  {
    icon: Globe,
    title: 'Research',
    desc: 'Explain quantum computing simply',
    gradient: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/20',
    iconColor: 'text-cyan-400',
  },
  {
    icon: BookOpen,
    title: 'Learn',
    desc: 'Teach me about machine learning',
    gradient: 'from-purple-500/20 to-fuchsia-500/20',
    border: 'border-purple-500/20',
    iconColor: 'text-purple-400',
  },
]

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'New conversation',
      messages: [],
      createdAt: new Date(),
    },
  ])
  const [activeId, setActiveId] = useState('1')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const activeConv = conversations.find((c) => c.id === activeId)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeConv?.messages])

  const handleSend = async (content: string) => {
    if (!activeId) return

    const userMsg: Message = { role: 'user', content, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? {
              ...c,
              title: c.messages.length === 0 ? content.slice(0, 50) + (content.length > 50 ? '...' : '') : c.title,
              messages: [...c.messages, userMsg],
            }
          : c
      )
    )

    setIsLoading(true)

    try {
      const allMessages = [...(activeConv?.messages || []), userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }))

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: allMessages }),
      })

      const data = await res.json()

      if (data.error) throw new Error(data.error)

      const assistantMsg: Message = {
        role: 'assistant',
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }

      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeId ? { ...c, messages: [...c.messages, assistantMsg] } : c
        )
      )
    } catch (err: any) {
      const errorMsg: Message = {
        role: 'assistant',
        content: `**Error:** ${err.message}\n\nPlease check that the AI model endpoint is configured and accessible.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeId ? { ...c, messages: [...c.messages, errorMsg] } : c
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleNew = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: 'New conversation',
      messages: [],
      createdAt: new Date(),
    }
    setConversations((prev) => [newConv, ...prev])
    setActiveId(newConv.id)
  }

  const handleDelete = (id: string) => {
    setConversations((prev) => prev.filter((c) => c.id !== id))
    if (activeId === id) {
      const remaining = conversations.filter((c) => c.id !== id)
      setActiveId(remaining[0]?.id || '')
    }
  }

  const isEmpty = activeConv?.messages.length === 0

  return (
    <div className="flex h-screen">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNew={handleNew}
        onDelete={handleDelete}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 flex items-center justify-between px-6 border-b border-white/[0.06] bg-[#0a0a0f]/60 backdrop-blur-xl flex-shrink-0">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold text-zinc-300 truncate max-w-xs">
              {isEmpty ? 'New Chat' : activeConv?.title}
            </h2>
            {activeConv && activeConv.messages.length > 0 && (
              <span className="text-[11px] text-zinc-600 bg-white/[0.03] px-2 py-0.5 rounded-full">
                {activeConv.messages.length} messages
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-violet-500/10 border border-violet-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-medium text-violet-400">Mimo V2.5 Pro</span>
            </div>
          </div>
        </header>

        {/* Messages / Empty State */}
        <div className="flex-1 overflow-y-auto">
          {isEmpty ? (
            /* Empty State — Hero */
            <div className="h-full flex flex-col items-center justify-center px-6">
              <div className="max-w-2xl w-full text-center">
                {/* Logo */}
                <div className="relative inline-block mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-2xl shadow-violet-500/30">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-violet-500/20 to-transparent blur-xl -z-10" />
                </div>

                {/* Title */}
                <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
                  What can I help with?
                </h1>
                <p className="text-zinc-500 text-sm mb-10 max-w-md mx-auto">
                  I'm Mimo, an AI assistant powered by advanced reasoning. Ask me anything — coding, writing, analysis, research, and more.
                </p>

                {/* Suggestion Grid */}
                <div className="grid grid-cols-3 gap-3 max-w-xl mx-auto">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(s.desc)}
                      className={`group p-4 rounded-xl bg-gradient-to-br ${s.gradient} border ${s.border} hover:border-opacity-40 transition-all duration-200 text-left hover:scale-[1.02] hover:shadow-lg`}
                    >
                      <s.icon className={`w-5 h-5 ${s.iconColor} mb-2.5`} />
                      <p className="text-xs font-semibold text-zinc-300 mb-0.5">{s.title}</p>
                      <p className="text-[11px] text-zinc-500 leading-snug">{s.desc}</p>
                    </button>
                  ))}
                </div>

                {/* Quick Actions */}
                <div className="flex items-center justify-center gap-3 mt-8">
                  {['Python', 'JavaScript', 'Essay', 'Email', 'SQL'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleSend(`Help me with ${tag}`)}
                      className="px-3 py-1.5 rounded-full text-[11px] font-medium text-zinc-500 bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] hover:text-zinc-400 transition-all"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Messages */
            <div className="max-w-3xl mx-auto px-6 py-6">
              {activeConv?.messages.map((msg, i) => (
                <ChatMessage
                  key={i}
                  role={msg.role}
                  content={msg.content}
                  timestamp={msg.timestamp}
                  isLast={i === activeConv.messages.length - 1}
                />
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="flex gap-4 mb-6 message-enter">
                  <div className="flex-shrink-0 mt-1">
                    <div className="relative">
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                        <Sparkles className="w-4 h-4 text-white animate-pulse" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-violet-400 mb-1.5">Mimo AI</p>
                    <div className="bg-white/[0.04] border border-white/[0.06] rounded-2xl rounded-bl-md px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-violet-400/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 bg-violet-400/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 bg-violet-400/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                        <span className="text-[12px] text-zinc-600">Thinking...</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </div>
    </div>
  )
}
